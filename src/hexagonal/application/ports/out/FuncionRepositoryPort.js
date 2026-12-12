/**
 * @typedef {import('../../../domain/funcion.js').Funcion} Funcion
 */

/**
 * @typedef {Object} FuncionRepositoryPort
 * @property {(funcion: Funcion) => Promise<Funcion>} create
 * @property {() => Promise<Funcion[]>} findAll
 * @property {(id: string) => Promise<Funcion | null>} findById
 */

export {};