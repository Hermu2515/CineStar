/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 */

export class InMemoryPeliculaAdapter {
  /**
   * @param {Pelicula[]} [peliculasIniciales]
   */
  constructor(peliculasIniciales = []) {
    /** @type {Map<string, Pelicula>} */
    this.items = new Map();

    for (const pelicula of peliculasIniciales) {
      this.items.set(pelicula.id, pelicula);
    }
  }

  /**
   * @param {Pelicula} pelicula
   * @returns {Promise<Pelicula>}
   */
  async create(pelicula) {
    this.items.set(pelicula.id, pelicula);
    return pelicula;
  }

  /**
   * @returns {Promise<Pelicula[]>}
   */
  async findAll() {
    return [...this.items.values()].sort(
      (a, b) =>
        b.createdAt.getTime() - a.createdAt.getTime() ||
        a.id.localeCompare(b.id),
    );
  }

  /**
   * @param {string} id
   * @returns {Promise<Pelicula | null>}
   */

  async findById(id) {
    return this.items.get(id) ?? null;
  }
}
