/**
 * app.js
 * ----------------------------------------------------------------------------
 * Crea y configura la aplicacion Express (middlewares, rutas, docs, errores).
 * IMPORTANTE: aqui NO hacemos app.listen(). Eso va en server.js.
 * Separarlos permite que las pruebas de integracion (supertest) importen "app"
 * sin levantar un puerto real.
 * ----------------------------------------------------------------------------
 */
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const taskRoutes = require('./routes/taskRoutes');
const swaggerSpec = require('./docs/swagger');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json()); // parsea el body JSON de las peticiones

// Ruta de salud / bienvenida
app.get('/', (req, res) => {
  res.json({
    api: 'TaskFlow Solutions',
    version: '1.0.0',
    documentacion: '/api-docs',
    recursos: { tareas: '/api/tareas' },
  });
});

// Documentacion Swagger (Pregunta 4)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas de la API (Pregunta 2)
app.use('/api/tareas', taskRoutes);

// Manejo de errores (siempre al final)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
