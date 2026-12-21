/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/**
 * @typedef {Object} ListMisReservasPort
 * @property {(usuarioId: string) => Promise<Reserva[]>} execute
 */

export {};