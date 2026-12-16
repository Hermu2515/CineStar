/**
 * @typedef {import('../../../application/ports/in/CreateReservaPort.js').CreateReservaPort} CreateReservaPort
 * @typedef {import('../../../application/ports/in/ConfirmReservaPort.js').ConfirmReservaPort} ConfirmReservaPort
 * @typedef {import('../../../application/ports/in/CancelReservaPort.js').CancelReservaPort} CancelReservaPort
 * @typedef {import('../../../application/ports/in/ListMisReservasPort.js').ListMisReservasPort} ListMisReservasPort
 */

export class ReservaHttpController {
  /**
   * @param {CreateReservaPort} createReservaPort
   * @param {ConfirmReservaPort} confirmReservaPort
   * @param {CancelReservaPort} cancelReservaPort
   * @param {ListMisReservasPort} listMisReservasPort
   */
  constructor(createReservaPort, confirmReservaPort, cancelReservaPort, listMisReservasPort) {
    this.createReservaPort = createReservaPort;
    this.confirmReservaPort = confirmReservaPort;
    this.cancelReservaPort = cancelReservaPort;
    this.listMisReservasPort = listMisReservasPort;
  }

  create = async (req, res, next) => {
    try {
      const body = typeof req.body === 'object' && req.body !== null ? req.body : {};
      const reserva = await this.createReservaPort.execute({
        ...body,
        usuarioId: req.user.sub,
      });
      return res.status(201).json(reserva);
    } catch (error) {
      return next(error);
    }
  };

  confirm = async (req, res, next) => {
    try {
      const reserva = await this.confirmReservaPort.execute({
        reservaId: req.params.id,
        usuarioId: req.user.sub,
      });
      return res.status(200).json(reserva);
    } catch (error) {
      return next(error);
    }
  };

  cancel = async (req, res, next) => {
    try {
      const result = await this.cancelReservaPort.execute({
        reservaId: req.params.id,
        usuarioId: req.user.sub,
      });
      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  };

  listMias = async (req, res, next) => {
    try {
      const reservas = await this.listMisReservasPort.execute(req.user.sub);
      return res.status(200).json(reservas);
    } catch (error) {
      return next(error);
    }
  };
}