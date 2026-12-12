/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 */

/**
 * @typedef {Object} CreatePeliculaInput
 * @property {unknown} titulo
 * @property {unknown} sinopsis
 * @property {unknown} duracionMinutos
 * @property {unknown} clasificacion
 * @property {unknown} genero
 * @property {unknown} estado
 * @property {unknown} [posterUrl]
 */

/**
 * @typedef {Object} CreatePeliculaPort
 * @property {(input: CreatePeliculaInput) => Promise<Pelicula>} execute
 */

export {};