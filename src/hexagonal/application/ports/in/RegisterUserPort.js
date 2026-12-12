/**
 * @typedef {import('../../../domain/usuario.js').Usuario} Usuario
 */

/**
 * @typedef {Object} RegisterUserInput
 * @property {unknown} nombre
 * @property {unknown} email
 * @property {unknown} password
 * @property {unknown} [rol]
 */

/**
 * @typedef {Object} RegisterUserPort
 * @property {(input: RegisterUserInput) => Promise<Usuario>} execute
 */

export {};