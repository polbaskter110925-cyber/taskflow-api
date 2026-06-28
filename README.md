# TaskFlow Solutions API

API REST para la **gestión de tareas colaborativas** dentro de un equipo de trabajo.
Permite registrar, asignar, actualizar, eliminar y consultar tareas en tiempo real.

> Producto Académico – Desarrollo de Aplicaciones Web
> Stack: **Node.js + Express + MySQL**

---

## 1. Arquitectura (Pregunta 1)

El proyecto usa una **arquitectura en capas** (variante del patrón **MVC**), que separa
responsabilidades y la hace escalable y mantenible. Cada capa solo conoce a la
siguiente, nunca al revés.

```
   Cliente (Postman / navegador)
            │  HTTP (JSON)
            ▼
   ┌──────────────────┐
   │   Routes         │  Define las URLs y el método HTTP
   └────────┬─────────┘
            ▼
   ┌──────────────────┐
   │   Controller     │  Traduce HTTP <-> servicio (req / res)
   └────────┬─────────┘
            ▼
   ┌──────────────────┐
   │   Service        │  Lógica de negocio + validación (sin SQL)
   └────────┬─────────┘
            ▼
   ┌──────────────────┐
   │   Repository     │  Único que conoce SQL (consultas preparadas)
   └────────┬─────────┘
            ▼
   ┌──────────────────┐
   │   MySQL (Pool)   │  Base de datos relacional
   └──────────────────┘
```

**Patrones de diseño aplicados:**

| Patrón | Dónde | Para qué |
|--------|-------|----------|
| **Singleton** | `config/db.js` | Un único *pool* de conexiones compartido por toda la app. |
| **Repository** | `repositories/taskRepository.js` | Aísla el acceso a datos; cambiar de motor de BD no afecta al resto. |
| **MVC / capas** | toda la carpeta `src/` | Separa modelo, controlador y lógica. |
| **Inyección de dependencias** | `TaskService(repo)` | El servicio recibe el repositorio → testeable y desacoplado (SOLID-D). |

**Principios SOLID** presentes: responsabilidad única (cada capa una tarea),
abierto/cerrado (se extiende sin modificar), e inversión de dependencias
(el servicio depende de una abstracción inyectada, no de MySQL directamente).

---

## 2. La API REST (Pregunta 2)

Recurso base: `/api/tareas`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/tareas` | Lista tareas. Filtros: `?estado=`, `?prioridad=`, `?usuarioAsignadoId=` |
| GET | `/api/tareas/:id` | Obtiene una tarea |
| POST | `/api/tareas` | Crea una tarea |
| PUT | `/api/tareas/:id` | Actualiza una tarea |
| DELETE | `/api/tareas/:id` | Elimina una tarea |

**Campos de una tarea:** `titulo`, `descripcion`, `prioridad`
(`baja`/`media`/`alta`), `estado` (`pendiente`/`en_progreso`/`completada`),
`usuarioAsignadoId`.

Ejemplo de cuerpo para crear:

```json
{
  "titulo": "Revisar pull request",
  "descripcion": "Revisar el PR #42 del módulo de login",
  "prioridad": "alta",
  "estado": "pendiente",
  "usuarioAsignadoId": 2
}
```

---

## 3. Cómo ejecutarlo

**Requisitos:** Node.js 18+ y XAMPP (Apache no hace falta; sí MySQL).

```bash
# 1. Instalar dependencias
npm install

# 2. Crear la base de datos
#    Abre phpMyAdmin (http://localhost/phpmyadmin) e importa database/schema.sql
#    (o pega su contenido en la pestaña SQL y ejecútalo)

# 3. Configurar credenciales
copy .env.example .env      # en Windows
#    Edita .env si tu MySQL tiene contraseña (en XAMPP suele estar vacía)

# 4. Levantar el servidor
npm start

# Servidor:  http://localhost:3000
# Swagger:   http://localhost:3000/api-docs
```

---

## 4. Pruebas y documentación (Pregunta 4)

```bash
npm test          # ejecuta pruebas unitarias y de integración (Jest + Supertest)
```

- **Documentación interactiva (Swagger):** `http://localhost:3000/api-docs`
- **Colección de Postman:** `postman/TaskFlow.postman_collection.json` (importar en Postman)

---

## 5. Estructura de carpetas

```
taskflow-api/
├── database/schema.sql          # esquema MySQL + datos de ejemplo
├── src/
│   ├── config/db.js             # Singleton del pool MySQL
│   ├── models/Task.js           # entidad de dominio
│   ├── repositories/            # acceso a datos (SQL)
│   ├── services/                # lógica de negocio + validación
│   ├── controllers/             # manejo HTTP + anotaciones Swagger
│   ├── routes/                  # definición de endpoints
│   ├── middlewares/             # manejo de errores
│   ├── docs/swagger.js          # configuración OpenAPI
│   ├── app.js                   # configura Express
│   └── server.js                # arranca el servidor
├── tests/                       # unitarias + integración
└── postman/                     # colección Postman
```
