/**
 * controllers/taskController.js
 * ----------------------------------------------------------------------------
 * Capa CONTROLADOR (la "C" de MVC).
 *   Recibe la peticion HTTP (req), llama al servicio y arma la respuesta (res).
 *   No contiene logica de negocio ni SQL: solo traduce HTTP <-> servicio.
 *
 * Las anotaciones /** @swagger ... *\/ generan la documentacion OpenAPI
 * que se vera en /api-docs (Pregunta 4).
 * ----------------------------------------------------------------------------
 */
const TaskRepository = require('../repositories/taskRepository');
const { TaskService } = require('../services/taskService');

// Inyeccion de dependencias: el servicio recibe el repositorio.
const service = new TaskService(new TaskRepository());

/**
 * @swagger
 * tags:
 *   name: Tareas
 *   description: Gestion de tareas colaborativas
 */

/**
 * @swagger
 * /api/tareas:
 *   get:
 *     summary: Lista tareas (con filtros opcionales)
 *     tags: [Tareas]
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema: { type: string, enum: [pendiente, en_progreso, completada] }
 *       - in: query
 *         name: prioridad
 *         schema: { type: string, enum: [baja, media, alta] }
 *       - in: query
 *         name: usuarioAsignadoId
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Lista de tareas }
 */
async function listar(req, res, next) {
  try {
    const tareas = await service.listar(req.query);
    res.json({ total: tareas.length, datos: tareas });
  } catch (error) {
    next(error);
  }
}

/**
 * @swagger
 * /api/tareas/{id}:
 *   get:
 *     summary: Obtiene una tarea por su id
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Tarea encontrada }
 *       404: { description: Tarea no encontrada }
 */
async function obtener(req, res, next) {
  try {
    const tarea = await service.obtener(Number(req.params.id));
    res.json(tarea);
  } catch (error) {
    next(error);
  }
}

/**
 * @swagger
 * /api/tareas:
 *   post:
 *     summary: Crea una nueva tarea
 *     tags: [Tareas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titulo]
 *             properties:
 *               titulo:            { type: string,  example: "Revisar pull request" }
 *               descripcion:       { type: string,  example: "Revisar el PR #42 del modulo de login" }
 *               prioridad:         { type: string,  enum: [baja, media, alta], example: "alta" }
 *               estado:            { type: string,  enum: [pendiente, en_progreso, completada], example: "pendiente" }
 *               usuarioAsignadoId: { type: integer, example: 2 }
 *     responses:
 *       201: { description: Tarea creada }
 *       400: { description: Datos invalidos }
 */
async function crear(req, res, next) {
  try {
    const tarea = await service.crear(req.body);
    res.status(201).json(tarea);
  } catch (error) {
    next(error);
  }
}

/**
 * @swagger
 * /api/tareas/{id}:
 *   put:
 *     summary: Actualiza una tarea existente
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:            { type: string }
 *               descripcion:       { type: string }
 *               prioridad:         { type: string, enum: [baja, media, alta] }
 *               estado:            { type: string, enum: [pendiente, en_progreso, completada] }
 *               usuarioAsignadoId: { type: integer }
 *     responses:
 *       200: { description: Tarea actualizada }
 *       404: { description: Tarea no encontrada }
 */
async function actualizar(req, res, next) {
  try {
    const tarea = await service.actualizar(Number(req.params.id), req.body);
    res.json(tarea);
  } catch (error) {
    next(error);
  }
}

/**
 * @swagger
 * /api/tareas/{id}:
 *   delete:
 *     summary: Elimina una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Tarea eliminada }
 *       404: { description: Tarea no encontrada }
 */
async function eliminar(req, res, next) {
  try {
    await service.eliminar(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
