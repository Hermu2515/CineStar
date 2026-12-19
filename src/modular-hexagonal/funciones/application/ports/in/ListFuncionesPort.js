/**
 * @typedef {import('../../../domain/funcion').FuncionConDisponibilidad} FuncionConDisponibilidad
 */

/**
 * @typedef {Object} ListFuncionesFilters
 * @property {string} [peliculaId]
 * @property {string} [fecha]
 */

/**
 * @typedef {Object} ListFuncionesPort
 * @property {(filters?: ListFuncionesFilters) => Promise<FuncionConDisponibilidad[]>}
 */
export {};