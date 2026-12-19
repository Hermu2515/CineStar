import { crearNotificacionesEnMemoria } from './adapters/out/memory/InMemoryNotificacionAdapter.js';
import { crearNotificacionesEnPostgres } from './adapters/out/database/PostgresNotificacionAdapter.js';
import { crearServicioNotificaciones } from './application/use-cases/ServicioNotificacionesUseCase.js';

/**
 * @param {{ modo?: 'memoria' | 'postgres', pool?: import('pg').Pool, generarId?: () => string }} [opciones]
 * @returns {import('./application/ports/in/NotificacionesPort.js').ApiNotificaciones}
 */
export function crearApiNotificaciones({ modo = 'memoria', pool, generarId } = {}) {
  if (modo === 'postgres') {
    if (!pool) {
      throw new Error('Se requiere pool de PostgreSQL para el modo postgres en notificaciones.');
    }
    return crearServicioNotificaciones(crearNotificacionesEnPostgres(pool), generarId);
  }

  return crearServicioNotificaciones(crearNotificacionesEnMemoria(), generarId);
}