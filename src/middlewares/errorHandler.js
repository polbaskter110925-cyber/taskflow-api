/**
 * middlewares/errorHandler.js
 * ----------------------------------------------------------------------------
 * Manejo CENTRALIZADO de errores. Cualquier "next(error)" termina aqui.
 * Convierte el error en una respuesta JSON con el codigo HTTP adecuado.
 * ----------------------------------------------------------------------------
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const respuesta = {
    error: err.name || 'Error',
    mensaje: err.message || 'Error interno del servidor',
  };
  if (status === 500) {
    console.error('[ERROR 500]', err);
    respuesta.mensaje = 'Error interno del servidor';
  }
  res.status(status).json(respuesta);
}

// Ruta no encontrada (404)
function notFound(req, res) {
  res.status(404).json({ error: 'NotFound', mensaje: `Ruta no encontrada: ${req.originalUrl}` });
}

module.exports = { errorHandler, notFound };
