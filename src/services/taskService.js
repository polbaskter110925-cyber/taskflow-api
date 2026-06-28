/**
 * services/taskService.js
 * ----------------------------------------------------------------------------
 * Capa de SERVICIO: aqui vive la LOGICA DE NEGOCIO (validaciones, reglas).
 * No sabe nada de HTTP (req/res) ni de SQL: solo orquesta.
 *
 * Inyeccion de dependencias (clase 3 - principio "D" de SOLID):
 *   El repositorio se recibe por el constructor. Gracias a esto, en las
 *   pruebas podemos pasar un repositorio FALSO (mock) y testear el servicio
 *   sin necesidad de una base de datos real.
 * ----------------------------------------------------------------------------
 */
const { PRIORIDADES, ESTADOS } = require('../models/Task');

// Error de validacion propio para distinguirlo de errores del servidor (500)
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.status = 400;
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
    this.status = 404;
  }
}

class TaskService {
  constructor(taskRepository) {
    this.repo = taskRepository; // <- inyeccion de dependencia
  }

  /** Sanitiza y valida los datos de entrada antes de tocar la BD. */
  _validar(datos, { parcial = false } = {}) {
    const limpio = {};

    if (datos.titulo !== undefined) {
      limpio.titulo = String(datos.titulo).trim();
    }
    if (!parcial && (!limpio.titulo || limpio.titulo.length === 0)) {
      throw new ValidationError('El campo "titulo" es obligatorio.');
    }
    if (limpio.titulo && limpio.titulo.length > 150) {
      throw new ValidationError('El "titulo" no puede superar los 150 caracteres.');
    }

    if (datos.descripcion !== undefined) {
      limpio.descripcion = datos.descripcion === null ? null : String(datos.descripcion).trim();
    }

    if (datos.prioridad !== undefined) {
      if (!PRIORIDADES.includes(datos.prioridad)) {
        throw new ValidationError(`"prioridad" debe ser uno de: ${PRIORIDADES.join(', ')}.`);
      }
      limpio.prioridad = datos.prioridad;
    }

    if (datos.estado !== undefined) {
      if (!ESTADOS.includes(datos.estado)) {
        throw new ValidationError(`"estado" debe ser uno de: ${ESTADOS.join(', ')}.`);
      }
      limpio.estado = datos.estado;
    }

    if (datos.usuarioAsignadoId !== undefined) {
      if (datos.usuarioAsignadoId === null) {
        limpio.usuarioAsignadoId = null;
      } else {
        const idNum = Number(datos.usuarioAsignadoId);
        if (!Number.isInteger(idNum) || idNum <= 0) {
          throw new ValidationError('"usuarioAsignadoId" debe ser un entero positivo o null.');
        }
        limpio.usuarioAsignadoId = idNum;
      }
    }

    return limpio;
  }

  async listar(filtros) {
    // Si llegan filtros invalidos, los ignoramos (o podriamos rechazar).
    const filtrosLimpios = {};
    if (filtros.estado && ESTADOS.includes(filtros.estado)) filtrosLimpios.estado = filtros.estado;
    if (filtros.prioridad && PRIORIDADES.includes(filtros.prioridad)) filtrosLimpios.prioridad = filtros.prioridad;
    if (filtros.usuarioAsignadoId) filtrosLimpios.usuarioAsignadoId = Number(filtros.usuarioAsignadoId);
    return this.repo.buscarTodas(filtrosLimpios);
  }

  async obtener(id) {
    const tarea = await this.repo.buscarPorId(id);
    if (!tarea) throw new NotFoundError(`No existe la tarea con id ${id}.`);
    return tarea;
  }

  async crear(datos) {
    const limpio = this._validar(datos);
    return this.repo.crear(limpio);
  }

  async actualizar(id, datos) {
    await this.obtener(id); // lanza 404 si no existe
    const limpio = this._validar(datos);
    return this.repo.actualizar(id, limpio);
  }

  async eliminar(id) {
    const eliminada = await this.repo.eliminar(id);
    if (!eliminada) throw new NotFoundError(`No existe la tarea con id ${id}.`);
    return true;
  }
}

module.exports = { TaskService, ValidationError, NotFoundError };
