/**
 * routes/taskRoutes.js
 * ----------------------------------------------------------------------------
 * Define las rutas REST y las conecta con el controlador.
 * Mapa de endpoints (Pregunta 2):
 *   GET    /api/tareas        -> listar (con ?estado= ?prioridad= ?usuarioAsignadoId=)
 *   GET    /api/tareas/:id    -> obtener una
 *   POST   /api/tareas        -> crear
 *   PUT    /api/tareas/:id    -> actualizar
 *   DELETE /api/tareas/:id    -> eliminar
 * ----------------------------------------------------------------------------
 */
const express = require('express');
const router = express.Router();
const controller = require('../controllers/taskController');

router.get('/', controller.listar);
router.get('/:id', controller.obtener);
router.post('/', controller.crear);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;
