/**
 * @typedef {Object} LoginUserInput
 * @property {unknown} email
 * @property {unknown} password
 */

/**
 * @typedef {Object} LoginUserOutput
 * @property {string} token
 * @property {{ id: string, nombre: string, email: string, rol: 'CLIENTE' | 'ADMIN' }} usuario
 */

/**
 * @typedef {Object} LoginUserPort
 * @property {(input: LoginUserInput) => Promise<LoginUserOutput>} execute
 */

export {};