/**
 * config/db.js
 * ----------------------------------------------------------------------------
 * Conexion a MySQL usando un POOL de conexiones.
 *
 * Patron de diseno: SINGLETON.
 *   El modulo se evalua una sola vez y exporta SIEMPRE el mismo pool.
 *   Asi evitamos abrir una conexion nueva por cada peticion (eso saturaria
 *   la base de datos). Todas las capas comparten la misma instancia.
 *
 *   -> Esto es justo lo que vimos en la clase 3 sobre el patron Singleton:
 *      "garantiza que una clase posea una unica instancia global".
 * ----------------------------------------------------------------------------
 */
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'taskflow_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Verificacion opcional de conexion al arrancar (ayuda a depurar)
async function verificarConexion() {
  try {
    const conexion = await pool.getConnection();
    console.log('[DB] Conexion a MySQL establecida correctamente.');
    conexion.release();
  } catch (error) {
    console.error('[DB] No se pudo conectar a MySQL:', error.message);
  }
}

module.exports = { pool, verificarConexion };
