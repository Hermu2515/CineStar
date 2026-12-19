/**
 * @typedef {import('../../../domain/pelicula').Pelicula} Pelicula
 */

/**
 * @typedef {Object} CrearPeliculaInput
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
 * @property {(input: CrearPeliculaInput)=> Promisa<Pelicula>} execute
 */

export {};