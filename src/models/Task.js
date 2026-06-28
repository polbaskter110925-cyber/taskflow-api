/**
 * models/Task.js
 * ----------------------------------------------------------------------------
 * Modelo de dominio "Tarea".
 *
 * En la capa de MODELO (la "M" de MVC) representamos la entidad del negocio:
 * sus atributos y las reglas que la definen. No tiene logica HTTP ni SQL.
 *
 * Atributos que pide la evaluacion:
 *   titulo, descripcion, prioridad, estado, usuario asignado.
 * ----------------------------------------------------------------------------
 */

// Valores permitidos (los mismos que el ENUM de la tabla en MySQL)
const PRIORIDADES = ['baja', 'media', 'alta'];
const ESTADOS = ['pendiente', 'en_progreso', 'completada'];

class Task {
  constructor({ id, titulo, descripcion, prioridad, estado, usuarioAsignadoId, creadoEn, actualizadoEn }) {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion ?? null;
    this.prioridad = prioridad ?? 'media';
    this.estado = estado ?? 'pendiente';
    this.usuarioAsignadoId = usuarioAsignadoId ?? null;
    this.creadoEn = creadoEn;
    this.actualizadoEn = actualizadoEn;
  }

  /**
   * Convierte una fila de la base de datos (snake_case) en un objeto Task.
   * Aisla el resto de la app de como estan nombradas las columnas.
   */
  static desdeFila(fila) {
    return new Task({
      id: fila.id,
      titulo: fila.titulo,
      descripcion: fila.descripcion,
      prioridad: fila.prioridad,
      estado: fila.estado,
      usuarioAsignadoId: fila.usuario_asignado_id,
      creadoEn: fila.creado_en,
      actualizadoEn: fila.actualizado_en,
    });
  }
}

module.exports = { Task, PRIORIDADES, ESTADOS };
