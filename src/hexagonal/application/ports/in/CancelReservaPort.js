/**
 * @typedef {Object} CancelReservaInput
 * @property {unknown} reservaId
 * @property {unknown} usuarioId
 */

/**
 * @typedef {Object} CancelReservaOutput
 * @property {string} id
 * @property {boolean} cancelada
 * @property {string} message
 */

/**
 * @typedef {Object} CancelReservaPort
 * @property {(input: CancelReservaInput) => Promise<CancelReservaOutput>} execute
 */

export {};