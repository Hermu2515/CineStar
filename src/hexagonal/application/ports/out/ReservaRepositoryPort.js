/**
 * @typedef {Object} ReservaResumen
 * @property {string} id
 * @property {string} funcionId
 * @property {'BLOQUEADA' | 'CONFIRMADA' | 'CANCELADA'} estado
 * @property {string[]} asientos
 * @property {Date} expiraEn
 */

/**
 * @typedef {Object} ReservaRepositoryPort
 * @property {() => Promise<ReservaResumen[]>} findAll
 */

export {};