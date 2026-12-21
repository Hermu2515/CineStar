/**
 * @typedef {import('../../domain/usuario').Usuario} Usuario
 * @typedef {import('../ports/out/UsuarioRepositoryPort').UsuarioRepositoryPort} UsuarioRepositoryPort
 */

export class GetUsuariosUseCase {
    /**
     * @param {UsuarioRepositoryPort} usuariosRepositorio
     */

    constructor(usuariosRepositorio){
        this.usuarios = usuariosRepositorio
    }

    /**
     * @returns {Promise<Usuario[]>}
     */
    async execute(){
        return this.usuarios.findAll();
    }
}