/**
 * repositories/taskRepository.js
 * ----------------------------------------------------------------------------
 * Patron de diseno: REPOSITORY.
 *   Esta capa es la UNICA que conoce SQL. Encapsula el acceso a datos y
 *   expone metodos con nombres del negocio (buscarTodas, crear, eliminar...).
 *   Si manana cambiamos MySQL por PostgreSQL, solo tocamos este archivo:
 *   las capas superiores ni se enteran (bajo acoplamiento -> SOLID).
 *
 * Seguridad (clase 4):
 *   TODAS las consultas usan parametros "?" (consultas preparadas).
 *   Nunca concatenamos texto del usuario dentro del SQL -> evita inyeccion SQL.
 * ----------------------------------------------------------------------------
 */
const { pool } = require('../config/db');
const { Task } = require('../models/Task');

class TaskRepository {
  /**
   * Devuelve todas las tareas, con filtros opcionales.
   * @param {Object} filtros - { estado, prioridad, usuarioAsignadoId }
   */
  async buscarTodas(filtros = {}) {
    let sql = 'SELECT * FROM tareas WHERE 1 = 1';
    const valores = [];

    if (filtros.estado) {
      sql += ' AND estado = ?';
      valores.push(filtros.estado);
    }
    if (filtros.prioridad) {
      sql += ' AND prioridad = ?';
      valores.push(filtros.prioridad);
    }
    if (filtros.usuarioAsignadoId) {
      sql += ' AND usuario_asignado_id = ?';
      valores.push(filtros.usuarioAsignadoId);
    }

    sql += ' ORDER BY creado_en DESC';

    const [filas] = await pool.query(sql, valores);
    return filas.map(Task.desdeFila);
  }

  async buscarPorId(id) {
    const [filas] = await pool.query('SELECT * FROM tareas WHERE id = ?', [id]);
    return filas.length ? Task.desdeFila(filas[0]) : null;
  }

  async crear(datos) {
    const sql = `
      INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_asignado_id)
      VALUES (?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.titulo,
      datos.descripcion ?? null,
      datos.prioridad ?? 'media',
      datos.estado ?? 'pendiente',
      datos.usuarioAsignadoId ?? null,
    ];
    const [resultado] = await pool.query(sql, valores);
    return this.buscarPorId(resultado.insertId);
  }

  async actualizar(id, datos) {
    const sql = `
      UPDATE tareas
      SET titulo = ?, descripcion = ?, prioridad = ?, estado = ?, usuario_asignado_id = ?
      WHERE id = ?
    `;
    const valores = [
      datos.titulo,
      datos.descripcion ?? null,
      datos.prioridad,
      datos.estado,
      datos.usuarioAsignadoId ?? null,
      id,
    ];
    await pool.query(sql, valores);
    return this.buscarPorId(id);
  }

  async eliminar(id) {
    const [resultado] = await pool.query('DELETE FROM tareas WHERE id = ?', [id]);
    return resultado.affectedRows > 0;
  }
}

module.exports = TaskRepository;
