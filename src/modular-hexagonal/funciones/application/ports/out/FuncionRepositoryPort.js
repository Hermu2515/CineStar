/**
 * @typedef {import('../../../domain/funcion').Funcion} Funcion
 */

/**
 * @typedef {Object} FuncionRepositoryPort
 * @property {(funcion: Funcion) => Promise<Funcion>} create
 * @property {() => Promise<Funcion[]>} findAll
 * @property {(id: string) => Promise<Funcion | null>} findById
 */

export {};