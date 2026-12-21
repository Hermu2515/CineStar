/**
 * @typedef {Object} WebToken
 * @property {string} sub
 * @property {string} email
 * @property {'CLIENTE' | 'ADMIN'} rol
 */

/**
 * @typedef {Object} TokenGeneratorPort
 * @property {(payload: WebToken) => string} sign
 * @property {(token: string) => WebToken} verify
 */

export {};