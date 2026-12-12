/**
 * @typedef {import('../../domain/usuario.js').Usuario} Usuario
 * @typedef {import('../ports/out/UsuarioRepositoryPort.js').UsuarioRepositoryPort} UsuarioRepositoryPort
 */
export class GetUsuariosUseCase {
    /**
   * @param {UsuarioRepositoryPort} usuariosRepository
   */
  constructor(usuariosRepository) {
    this.usuarios = usuariosRepository;
  }

  /**
   * @returns {Promise<Usuario[]>}
   */

  async execute() {
    return this.usuarios.findAll();
  }
}

