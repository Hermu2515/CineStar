/**
 * @typedef {import('../../../application/ports/in/ListPeliculasPort.js').ListPeliculasPort} ListPeliculasPort
 */

export class PeliculaHttpController {
  /**
   * @param {ListPeliculasPort} listPeliculasPort
   */
  constructor(listPeliculasPort) {
    this.listPeliculasPort = listPeliculasPort;
  }

  list = async (req, res, next) => {
    try {
      const peliculas = await this.listPeliculasPort.execute({
        genero: req.query.genero,
        estado: req.query.estado,
      });
      return res.status(200).json(peliculas);
    } catch (error) {
      return next(error);
    }
  };
}