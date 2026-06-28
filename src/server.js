/**
 * server.js
 * ----------------------------------------------------------------------------
 * Punto de entrada: levanta el servidor HTTP en el puerto configurado.
 * ----------------------------------------------------------------------------
 */
require('dotenv').config();
const app = require('./app');
const { verificarConexion } = require('./config/db');

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`[SERVER] API escuchando en http://localhost:${PORT}`);
  console.log(`[SERVER] Documentacion Swagger en http://localhost:${PORT}/api-docs`);
  await verificarConexion();
});
