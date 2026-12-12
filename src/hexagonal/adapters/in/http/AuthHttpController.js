/**
 * @typedef {import('../../../application/ports/in/RegisterUserPort.js').RegisterUserPort} RegisterUserPort
 * @typedef {import('../../../application/ports/in/LoginUserPort.js').LoginUserPort} LoginUserPort
 * @typedef {import('../../../application/ports/in/GetUsuariosPort.js').GetUsuariosPort} GetUsuariosPort
 */

export class AuthHttpController {
  /**
   * @param {RegisterUserPort} registerUserPort
   * @param {LoginUserPort} loginUserPort
   * @param {GetUsuariosPort} getUsuariosPort
   */
  constructor(registerUserPort, loginUserPort, getUsuariosPort) {
    this.registerUserPort = registerUserPort;
    this.loginUserPort = loginUserPort;
    this.getUsuariosPort = getUsuariosPort;
  }

  register = async (req, res, next) => {
    try {
      const usuario = await this.registerUserPort.execute(req.body);
      return res.status(201).json(usuario);
    } catch (error) {
      return next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const result = await this.loginUserPort.execute(req.body);
      return res.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  };

  getAll = async (_req, res, next) => {
    try {
      const usuarios = await this.getUsuariosPort.execute();
      return res.status(200).json(usuarios);
    } catch (error) {
      return next(error);
    }
  };
}