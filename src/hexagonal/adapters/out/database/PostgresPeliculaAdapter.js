/**
 * @typedef {import('../../../domain/pelicula.js').Pelicula} Pelicula
 */

export class PostgresPeliculaAdapter {
  constructor(pool) {
    this.pool = pool;
  }

  /**
   * @returns {Promise<Pelicula[]>}
   */
  async findAll() {
    const result = await this.pool.query(
      `SELECT id, titulo, sinopsis, duracion_minutos, clasificacion, genero, estado, poster_url, created_at
       FROM peliculas
       ORDER BY created_at DESC, id ASC`
    );
    return result.rows.map((row) => this.toPelicula(row));
  }

  /**
   * @param {Record<string, any>} row
   * @returns {Pelicula}
   */
  toPelicula(row) {
    return {
      id: row.id,
      titulo: row.titulo,
      sinopsis: row.sinopsis,
      duracionMinutos: Number(row.duracion_minutos),
      clasificacion: row.clasificacion,
      genero: row.genero,
      estado: row.estado,
      posterUrl: row.poster_url,
      createdAt: row.created_at,
    };
  }
}