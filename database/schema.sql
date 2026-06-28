-- =====================================================================
--  TaskFlow Solutions - Esquema de base de datos (MySQL)
--  Ejecutar en phpMyAdmin (XAMPP) o en consola MySQL.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS taskflow_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskflow_db;

-- ---------------------------------------------------------------------
-- Tabla: usuarios (los miembros del equipo a los que se asignan tareas)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(100)        NOT NULL,
  email     VARCHAR(150) UNIQUE NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- Tabla: tareas
--   - prioridad: baja | media | alta
--   - estado:    pendiente | en_progreso | completada
--   - usuario_asignado_id: FK hacia usuarios (clave foranea)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tareas (
  id                  INT AUTO_INCREMENT PRIMARY KEY,
  titulo              VARCHAR(150) NOT NULL,
  descripcion         TEXT,
  prioridad           ENUM('baja', 'media', 'alta')               NOT NULL DEFAULT 'media',
  estado              ENUM('pendiente', 'en_progreso', 'completada') NOT NULL DEFAULT 'pendiente',
  usuario_asignado_id INT,
  creado_en           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_tarea_usuario
    FOREIGN KEY (usuario_asignado_id)
    REFERENCES usuarios(id)
    ON DELETE SET NULL
);

-- Indices para acelerar los filtros que pide la evaluacion
CREATE INDEX idx_tareas_estado    ON tareas(estado);
CREATE INDEX idx_tareas_prioridad ON tareas(prioridad);
CREATE INDEX idx_tareas_usuario   ON tareas(usuario_asignado_id);

-- ---------------------------------------------------------------------
-- Datos de ejemplo (semilla) para probar de inmediato
-- ---------------------------------------------------------------------
INSERT INTO usuarios (nombre, email) VALUES
  ('Ana Torres',   'ana@taskflow.com'),
  ('Luis Ramirez', 'luis@taskflow.com'),
  ('Sofia Vega',   'sofia@taskflow.com');

INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_asignado_id) VALUES
  ('Disenar mockups del dashboard', 'Wireframes en Figma de la vista principal', 'alta',  'en_progreso', 1),
  ('Configurar base de datos',      'Crear esquema y tablas en MySQL',           'alta',  'completada',  2),
  ('Escribir pruebas unitarias',    'Cobertura del servicio de tareas',          'media', 'pendiente',   3),
  ('Documentar la API con Swagger', 'Anotaciones OpenAPI en las rutas',          'baja',  'pendiente',   1);
