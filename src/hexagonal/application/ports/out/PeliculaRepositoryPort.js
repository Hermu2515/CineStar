/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 *
 * 
 * @typedef {Object} PeliculaRepositoryPort
 * @property {(pelicula: Pelicula)=>Promise<Pelicula>} create
 * @property {() => Promise<Pelicula[]>} findAll
 * @property {(id: string) => Promise<Pelicula | null>} findById}
 */
export {};