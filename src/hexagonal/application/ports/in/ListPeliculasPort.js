/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 *
 *
 * 
 * @typedef {Object} ListPeliculasPort
 * @property {(filters?: ListPeliculasFilters) => Promise<Pelicula[]>} execute
 */
export {};