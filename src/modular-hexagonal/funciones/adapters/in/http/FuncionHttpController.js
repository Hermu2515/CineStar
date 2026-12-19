/**
 * @typedef {import('../../../application/ports/in/CreateFuncionPort.js').CreateFuncionPort} CreateFuncionPort
 * @typedef {import('../../../application/ports/in/ListFuncionesPort.js').ListFuncionesPort} ListFuncionesPort
 */

export class FuncionHttpController {
  /**
   * @param {CreateFuncionPort} createFuncionPort
   * @param {ListFuncionesPort} listFuncionesPort
   */
  constructor(createFuncionPort, listFuncionesPort) {
    this.createFuncionPort = createFuncionPort;
    this.listFuncionesPort = listFuncionesPort;
  }

  create = async (req, res, next) => {
    try {
      const funcion = await this.createFuncionPort.execute(req.body);
      return res.status(201).json(funcion);
    } catch (error) {
      return next(error);
    }
  };

  list = async (req, res, next) => {
    try {
      const funciones = await this.listFuncionesPort.execute({
        peliculaId: typeof req.query.peliculaId === 'string' ? req.query.peliculaId : undefined,
        fecha: typeof req.query.fecha === 'string' ? req.query.fecha : undefined,
      });
      return res.status(200).json(funciones);
    } catch (error) {
      return next(error);
    }
  };
}