/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/**
 * @typedef {Object} CreateReservaInput
 * @property {unknown} usuarioId
 * @property {unknown} funcionId
 * @property {unknown} asientos
 */

/**
 * @typedef {Object} CreateReservaPort
 * @property {(input: CreateReservaInput) => Promise<Reserva>} execute
 */

export {};