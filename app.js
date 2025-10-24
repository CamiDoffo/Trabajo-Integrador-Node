import express from 'express'
import cors from "cors"
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken"
import mongoose from "mongoose"

const server = express()
server.use(cors())
server.use(express.json())

// status
server.get("/", (request, response) => {
    response.json({ status: false })
})

const connectDb = async () => {
  await mongoose.connect("mongodb://localhost:27017/curso-node")
  console.log("✅ Conectado a MongoDB con éxito")
}

// Creacion de esquema de MongoDB
const residentSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    departamento: { type: String, required: true },
    telefono: { type: Number },
    email: { type: String, required: true, unique: true }
}, {
    versionKey: false
})

const adminSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, {
    versionKey: false
})

const Resident = mongoose.model("Resident", residentSchema)
const Admin = mongoose.model("Admin", adminSchema)

const authMiddleware = (request, response, next) => {
  // ✅ validar el token -> validar la sesión
  const token = request.headers.authorization

  if (!token) {
    response.json({ status: "Se necesita el permiso" })
  }

  const decoded = jwt.verify(token, "CLAVE_SECRETA")
  console.log(decoded)
  next()
}

// agregar un usuario en la db
server.post("/auth/register", async (request, response) => {
  const body = request.body

  const admin = await Admin.findOne({ email: body.email })

  if (admin) {
    return response.status(400).json({ message: "Administrador ya registrado!" })
  }

  const hash = await bcrypt.hash(body.password, 10)

  const newAdmin = new Admin({
    nombre: body.nombre,
    email: body.email,
    password: hash
  })

  await newAdmin.save()

  response.json(newAdmin)
})

// creación de sesión -> una sesión me permite ingresar a los datos por cierto tiempo
server.post("/auth/login", async (request, response) => {
  const body = request.body

  const admin = await Admin.findOne({ email: body.email })

  if (!admin) {
    return response.status(401).json({ status: "Usuario no encontrado, credenciales invalidas" })
  }

  const passwordValidada = await bcrypt.compare(body.password, admin.password)
  if (!passwordValidada) {
    return response.status(401).json({ status: "Usuario no encontrado, credenciales invalidas" })
  }

  const token = jwt.sign({ id: admin.id, nombre: admin.nombre, email: admin.email }, "CLAVE_SECRETA", { expiresIn: "1h" })

  response.json({ token })
})

server.get("/residents", async (request, response) => {
    const residents = await Resident.find()
    response.json(residents)
})

server.post("/residents", authMiddleware, async (request, response) => {
    const body = request.body
    const {nombre, departamento, telefono, email} = body

    if(!nombre || !departamento || !email ){
        return response.status(400).json({ status: "Data invalida, intentelo nuevamente!" })
    }

    const newResident = new Resident({
        nombre,
        departamento,
        telefono,
        email
    })

    await newResident.save()
    response.json(newResident)
})

server.patch("/residents/:id", authMiddleware, async (request, response) => {
    const body = request.body
    const id = request.params.id

    const updatedResident = await Resident.findByIdAndUpdate(id, body, { new: true })

    if(!updatedResident){
        return response.status(404).json({ error: "Residente no encontrado" })
    }

    response.json(updatedResident)
})

server.delete("/residents/:id", authMiddleware, async (request, response) => {
    const id = request.params.id

    const deletedResident = await Resident.findByIdAndDelete(id)

    if(!deletedResident){
        return response.status(404).json({ error: "Residente no encontrado" })
    }

    response.json(deletedResident)
})

server.listen(1111, () => {
  connectDb()
  console.log(`Server conectado en http://localhost:1111`)
})
