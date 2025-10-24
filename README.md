### Trabajo práctico integrador final - Curso Node: Sistema de gestion de residentes de edificio

Este proyecto consiste en una **API REST desarrollada con Node.js y Express**, que permite gestionar la información de los **residentes de un edificio**.  
Fue realizado a partir de la base del proyecto de la **Clase 4** del curso, adaptado a un nuevo recurso: **"residentes"**.

El objetivo es aplicar los conceptos de creación de servicios REST, manejo de colecciones en una base de datos (archivo JSON) y autenticación mediante **tokens de seguridad (JWT)**.


## Funcionalidades principales

Los servicios permiten realizar operaciones CRUD sobre la colección de **residentes**:

| Método | Endpoint | Descripción | Autenticación |
|:-------|:----------|:-------------|:---------------|
| **GET** | `/residentes` | Lista todos los residentes | No requiere token |
| **POST** | `/residentes` | Crea un nuevo residente | Requiere token |
| **PUT** | `/residentes/:id` | Modifica los datos de un residente existente | Requiere token |
| **DELETE** | `/residentes/:id` | Elimina un residente de la base de datos | Requiere token |

Además, se incluye un servicio de autenticación para obtener el token:

| Método | Endpoint | Descripción |
|:-------|:----------|:-------------|
| **POST** | `/auth/register` | Registra un administrador autorizado |
| **POST** | `/auth/login` | Devuelve un token JWT válido por una hora |

## Créditos
- Autora: Camila Doffo
- Año: 2025
- Curso: Desarrollo con Node JS.