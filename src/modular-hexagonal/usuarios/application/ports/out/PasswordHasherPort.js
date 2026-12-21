/**
 * @typedef {Object} PasswordHasherPort
 * @property {(plainPassword: string) => Promise<string>} hash
 * @property {(plainPassword: string, passwordHash: string) => Promise<boolean>} compare
 */

export {};