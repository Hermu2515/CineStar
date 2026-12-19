import {randomUUID} from 'node:crypto'
import { crearNotificacion } from '../../domain/notificacion'

/**
 * @param {import('../ports/out/NotificacionesRepositoryPort').RepositorioNotificaciones} repositorio
 * @param {()=>string} [generarId]
 * @returns {import('../ports/in/NotificacionesPort').ApiNotificaciones}
 */

export function crearServicioNotificaciones(repositorio, generarId = randomUUID){
    async function registrar(solicitud){
        const notificacion = crearNotificacion({
            id: generarId(),
            ...solicitud
        });
        await repositorio.guardar(notificacion);
        return notificacion
    }

    return {
        registrar,
        async registrarConfirmacion(reserva){
            return registrar({
                tipo: 'RESERVA_CONFIRMADA',
                estado: 'OK',
                mensaje:`Reserva ${reserva.id} confirmada.`,
                entidadTipo: 'RESERVA',
                entidadId: reserva.id,
                usuarioId: reserva.usuarioId ?? null
            });
        },
        listar: () => repositorio.listar()
    };
}