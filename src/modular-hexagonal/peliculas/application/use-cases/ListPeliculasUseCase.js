/**
 * @typedef {import('../../domain/pelicula.js').Pelicula} Pelicula
 * @typedef {import('../ports/in/ListPeliculasPort.js').ListPeliculasFilters} ListPeliculasFilters
 * @typedef {import('../ports/out/PeliculaRepositoryPort.js').PeliculaRepositoryPort} PeliculaRepositoryPort
 */

export class ListPeliculasUseCase {
  /**
   * @param {PeliculaRepositoryPort} peliculasRepository
   */
  constructor(peliculasRepository) {
    this.peliculas = peliculasRepository;
  }

  /**
   * @param {ListPeliculasFilters} [filters]
   * @returns {Promise<Pelicula[]>}
   */
  async execute(filters = {}) {
    const todas = await this.peliculas.findAll();

    return todas.filter((pelicula) => {
      if (
        filters.genero &&
        pelicula.genero.toLowerCase() !== String(filters.genero).trim().toLowerCase()
      ) {
        return false;
      }
      if (filters.estado && pelicula.estado !== String(filters.estado).trim()) {
        return false;
      }
      return true;
    });
  }
}