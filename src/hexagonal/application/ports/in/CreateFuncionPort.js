/**
 * @typedef {import('../../../domain/funcion.js').Funcion} Funcion
 */
/**
 * @typedef {Object} CreateFuncionInput
 * @property {unknown} peliculaId
 * @property {unknown} sala
 * @property {unknown} horarioInicio
 * @property {unknown} precioEntrada
 * @property {unknown} capacidadTotal
 */

/**
 * @typedef {Object} CreateFuncionPort
 * @property {(input: CreateFuncionInput) => Promise<Funcion>} execute
 */

export {}