/**
 * docs/swagger.js
 * ----------------------------------------------------------------------------
 * Configuracion de Swagger (OpenAPI). Lee las anotaciones @swagger de los
 * controladores y genera la documentacion interactiva en /api-docs.
 * ----------------------------------------------------------------------------
 */
const swaggerJsdoc = require('swagger-jsdoc');

const opciones = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TaskFlow Solutions API',
      version: '1.0.0',
      description: 'API REST para la gestion de tareas colaborativas de un equipo de trabajo.',
    },
    servers: [{ url: 'http://localhost:3000', description: 'Servidor local' }],
  },
  apis: ['./src/controllers/*.js'], // de aqui lee las anotaciones
};

module.exports = swaggerJsdoc(opciones);
