/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 */

 /**
 * @typedef {Object} ListPeliculasFilters
 * @property {string} [genero]
 * @property {string} [estado]
 */

/** 
 * @typedef {Object} ListPeliculasPort
 * @property {(filters?: ListPeliculasFilters) => Promise<Pelicula[]>} execute
 */
export {};