/**
 * @returns {import('../../../application/ports/out/NotificacionesRepositoryPort').RepositorioNotificaciones}
 */

export function crearNotificacionesEnMemoria(){
    /**
     * @type {import('../../../domain/notificacion.js').Notificacion[]}
     */
    const registros = [];
    return {
        async guardar(notificacion){
            registros.push(notificacion);
        },
        async listar(){
            return [...registros];
        }
    }
}