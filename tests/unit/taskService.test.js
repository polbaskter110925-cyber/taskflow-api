/**
 * tests/unit/taskService.test.js
 * ----------------------------------------------------------------------------
 * PRUEBAS UNITARIAS del servicio.
 * No tocan la base de datos: usamos un repositorio FALSO (mock) en memoria.
 * Esto es posible gracias a la inyeccion de dependencias (SOLID - principio D).
 * ----------------------------------------------------------------------------
 */
const { TaskService, ValidationError, NotFoundError } = require('../../src/services/taskService');

// Repositorio falso: simula la BD con un arreglo en memoria.
function crearRepoFalso() {
  let tareas = [
    { id: 1, titulo: 'Tarea A', prioridad: 'alta', estado: 'pendiente', usuarioAsignadoId: 1 },
  ];
  let secuencia = 2;
  return {
    async buscarTodas(filtros = {}) {
      return tareas.filter((t) =>
        (!filtros.estado || t.estado === filtros.estado) &&
        (!filtros.prioridad || t.prioridad === filtros.prioridad) &&
        (!filtros.usuarioAsignadoId || t.usuarioAsignadoId === filtros.usuarioAsignadoId)
      );
    },
    async buscarPorId(id) {
      return tareas.find((t) => t.id === id) || null;
    },
    async crear(datos) {
      const nueva = { id: secuencia++, ...datos };
      tareas.push(nueva);
      return nueva;
    },
    async actualizar(id, datos) {
      const t = tareas.find((x) => x.id === id);
      Object.assign(t, datos);
      return t;
    },
    async eliminar(id) {
      const antes = tareas.length;
      tareas = tareas.filter((t) => t.id !== id);
      return tareas.length < antes;
    },
  };
}

describe('TaskService', () => {
  let service;
  beforeEach(() => {
    service = new TaskService(crearRepoFalso());
  });

  test('crea una tarea valida', async () => {
    const t = await service.crear({ titulo: 'Nueva tarea', prioridad: 'media' });
    expect(t.id).toBeDefined();
    expect(t.titulo).toBe('Nueva tarea');
  });

  test('rechaza tarea sin titulo (ValidationError)', async () => {
    await expect(service.crear({ descripcion: 'sin titulo' }))
      .rejects.toBeInstanceOf(ValidationError);
  });

  test('rechaza prioridad invalida', async () => {
    await expect(service.crear({ titulo: 'X', prioridad: 'urgentisima' }))
      .rejects.toBeInstanceOf(ValidationError);
  });

  test('obtener tarea inexistente lanza NotFoundError', async () => {
    await expect(service.obtener(999)).rejects.toBeInstanceOf(NotFoundError);
  });

  test('filtra por estado', async () => {
    await service.crear({ titulo: 'Pendiente 1', estado: 'pendiente' });
    await service.crear({ titulo: 'Completada 1', estado: 'completada' });
    const completadas = await service.listar({ estado: 'completada' });
    expect(completadas.every((t) => t.estado === 'completada')).toBe(true);
  });

  test('elimina una tarea existente', async () => {
    const ok = await service.eliminar(1);
    expect(ok).toBe(true);
  });
});
