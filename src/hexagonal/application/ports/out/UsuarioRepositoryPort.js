/**
 * @typedef {import('../../../domain/usuario.js').Usuario} Usuario
 */

/**
 * @typedef {Object} UsuarioRepositoryPort
 * @property {(usuario: Usuario) => Promise<Usuario>} create
 * @property {() => Promise<Usuario[]>} findAll
 * @property {(email: string) => Promise<Usuario | null>} findByEmail
 * @property {(id: string) => Promise<Usuario | null>} findById
 */

export {};