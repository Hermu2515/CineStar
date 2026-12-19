export const ESTADOS_VALIDOS = ['ESTRENO', 'PRE_ESTRENO', 'PRE_VENTA'];

/**
 * @typedef {Object} PeliculaDetails
 * @property {string} titulo
 * @property {string} sinopsis
 * @property {number} duracionMinutos
 * @property {string} clasificacion
 * @property {string} genero
 * @property {'ESTRENO' | 'PRE_ESTRENO' | 'PRE_VENTA'} estado
 * @property {string | null} posterUrl
 */

/**
 * Modelo de datos de una película en CineStar
 * @typedef {Object} Pelicula
 * @property {string} id
 * @property {string} titulo
 * @property {string} sinopsis
 * @property {number} duracionMinutos
 * @property {string} clasificacion
 * @property {string} genero
 * @property {'ESTRENO' | 'PRE_ESTRENO' | 'PRE_VENTA'} estado
 * @property {string | null} posterUrl
 * @property {Date} createdAt
 */

export class InvalidPeliculaDomainError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = 'InvalidPeliculaDomainError';
  }
}

/**
 * @param {string} id
 * @param {PeliculaDetails} details
 * @returns {Pelicula}
 */
export function buildPelicula(id, details) {
  if (!Number.isInteger(details.duracionMinutos) || details.duracionMinutos <= 0) {
    throw new InvalidPeliculaDomainError('duracionMinutos debe ser un número entero mayor a 0.');
  }
  if (!ESTADOS_VALIDOS.includes(details.estado)) {
    throw new InvalidPeliculaDomainError('estado debe ser ESTRENO, PRE_ESTRENO o PRE_VENTA.');
  }
  return {
    id,
    titulo: details.titulo,
    sinopsis: details.sinopsis,
    duracionMinutos: details.duracionMinutos,
    clasificacion: details.clasificacion,
    genero: details.genero,
    estado: details.estado,
    posterUrl: details.posterUrl ?? null,
    createdAt: new Date(),
  };
}