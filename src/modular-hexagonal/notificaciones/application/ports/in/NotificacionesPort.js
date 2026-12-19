/**
 * @typedef {Omit<import('../../../domain/notificacion.js').DatosNotificacion, 'id' | 'createdAt'>} SolicitudNotificacion
 *
 * @typedef {Object} ApiNotificaciones
 * @property {(solicitud: SolicitudNotificacion) => Promise<import('../../../domain/notificacion.js').Notificacion>} registrar
 * @property {(reserva: { id: string, usuarioId?: string | null, funcionId?: string | null }) => Promise<import('../../../domain/notificacion.js').Notificacion>} registrarConfirmacion
 * @property {() => Promise<import('../../../domain/notificacion.js').Notificacion[]>} listar
 */
export {};