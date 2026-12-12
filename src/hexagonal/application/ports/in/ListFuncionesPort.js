/**
 * @typedef {import('../../../domain/funcion.js').FuncionConDisponibilidad} FuncionConDisponibilidad
 */

/**
 * @typedef {Object} ListFuncionesFilters
 * @property {string} [peliculaId]
 * @property {string} [fecha]
 */

/**
 * @typedef {Object} ListFuncionesPort
 * @property {(filters?: ListFuncionesFilters) => Promise<FuncionConDisponibilidad[]>} execute
 */

export {};