export const ROLES_VALIDOS = ["CLIENTE", "ADMIN"];

/**
 * @typedef {Object} UsuarioDetails
 * @property {string} nombre
 * @property {string} email
 * @property {string} passwordHash
 * @property {'CLIENTE' | 'ADMIN'} rol
 */

/**
 * @typedef {Object} Usuario
 * @property {string} id
 * @property {string} nombre
 * @property {string} email
 * @property {string} [passwordHash]
 * @property {'CLIENTE' | 'ADMIN'} rol
 * @property {Date} createdAt
 */

export class InvalidUsuarioDomainError extends Error {
  /**@param {string} message */
  constructor(message) {
    super(message);
    this.name = "InvalidUsuarioDomainError";
  }
}

/**
 * @param {string} id
 * @param {UsuarioDetails} details
 * @returns {Usuario}
 */
export function buildUsuario(id, details) {
  if (!ROLES_VALIDOS.includes(details.rol)) {
    throw new InvalidUsuarioDomainError("rol debe ser CLIENTE o ADMIN.");
  }
  return {
    id,
    nombre: details.nombre,
    email: details.email,
    passwordHash: details.passwordHash,
    rol: details.rol,
    createdAt: new Date(),
  };
}
