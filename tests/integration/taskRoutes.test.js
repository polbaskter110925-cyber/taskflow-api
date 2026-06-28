/**
 * tests/integration/taskRoutes.test.js
 * ----------------------------------------------------------------------------
 * PRUEBAS DE INTEGRACION de los endpoints HTTP con supertest.
 * Probamos toda la cadena Express -> rutas -> controlador -> servicio,
 * pero "mockeamos" el repositorio para no depender de una BD real.
 * ----------------------------------------------------------------------------
 */

// Mock del modulo del repositorio ANTES de importar la app.
jest.mock('../../src/repositories/taskRepository', () => {
  let tareas = [
    { id: 1, titulo: 'Tarea inicial', descripcion: null, prioridad: 'alta', estado: 'pendiente', usuarioAsignadoId: 1 },
  ];
  let secuencia = 2;
  return jest.fn().mockImplementation(() => ({
    async buscarTodas(filtros = {}) {
      return tareas.filter((t) =>
        (!filtros.estado || t.estado === filtros.estado) &&
        (!filtros.prioridad || t.prioridad === filtros.prioridad) &&
        (!filtros.usuarioAsignadoId || t.usuarioAsignadoId === filtros.usuarioAsignadoId)
      );
    },
    async buscarPorId(id) { return tareas.find((t) => t.id === id) || null; },
    async crear(datos) { const n = { id: secuencia++, ...datos }; tareas.push(n); return n; },
    async actualizar(id, datos) { const t = tareas.find((x) => x.id === id); Object.assign(t, datos); return t; },
    async eliminar(id) { const a = tareas.length; tareas = tareas.filter((t) => t.id !== id); return tareas.length < a; },
  }));
});

const request = require('supertest');
const app = require('../../src/app');

describe('API /api/tareas', () => {
  test('GET /api/tareas -> 200 y lista', async () => {
    const res = await request(app).get('/api/tareas');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.datos)).toBe(true);
  });

  test('POST /api/tareas -> 201 crea tarea', async () => {
    const res = await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Tarea de prueba', prioridad: 'media' });
    expect(res.status).toBe(201);
    expect(res.body.titulo).toBe('Tarea de prueba');
  });

  test('POST sin titulo -> 400', async () => {
    const res = await request(app).post('/api/tareas').send({ descripcion: 'falta titulo' });
    expect(res.status).toBe(400);
  });

  test('GET /api/tareas/:id inexistente -> 404', async () => {
    const res = await request(app).get('/api/tareas/9999');
    expect(res.status).toBe(404);
  });

  test('PUT /api/tareas/:id -> 200 actualiza', async () => {
    const res = await request(app)
      .put('/api/tareas/1')
      .send({ titulo: 'Tarea editada', prioridad: 'baja', estado: 'completada' });
    expect(res.status).toBe(200);
    expect(res.body.estado).toBe('completada');
  });

  test('DELETE /api/tareas/:id -> 204', async () => {
    const res = await request(app).delete('/api/tareas/1');
    expect(res.status).toBe(204);
  });
});
