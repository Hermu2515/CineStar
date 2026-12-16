/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/**
 * @typedef {Object} ConfirmReservaInput
 * @property {unknown} reservaId
 * @property {unknown} usuarioId
 */

/**
 * @typedef {Object} ConfirmReservaPort
 * @property {(input: ConfirmReservaInput) => Promise<Reserva>} execute
 */

export {};