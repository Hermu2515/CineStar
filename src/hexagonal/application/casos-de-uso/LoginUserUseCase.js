import { UnauthorizedError, ValidationError } from '../error/errors.js';

/**
 * @typedef {import('../ports/in/LoginUserPort.js').LoginUserInput} LoginUserInput
 * @typedef {import('../ports/in/LoginUserPort.js').LoginUserOutput} LoginUserOutput
 * @typedef {import('../ports/out/UsuarioRepositoryPort.js').UsuarioRepositoryPort} UsuarioRepositoryPort
 * @typedef {import('../ports/out/PasswordHasherPort.js').PasswordHasherPort} PasswordHasherPort
 * @typedef {import('../ports/out/TokenGeneratorPort.js').TokenGeneratorPort} TokenGeneratorPort
 */

export class LoginUserUseCase {
    /**
   * @param {UsuarioRepositoryPort} usuariosRepository
   * @param {PasswordHasherPort} passwordHasher
   * @param {TokenGeneratorPort} tokenGenerator
   */

    constructor(usuariosRepository, passwordHasher, tokenGenerator) {
    this.usuarios = usuariosRepository;
    this.hasher = passwordHasher;
    this.tokens = tokenGenerator;
  }
  /**
   * @param {LoginUserInput} input
   * @returns {Promise<LoginUserOutput>}
   */
  async execute(input){
    if (typeof input !== 'object' || input === null || Array.isArray(input)) {
      throw new ValidationError('El cuerpo debe ser un objeto JSON.');
    }
    if (typeof input !== 'object' || input === null || Array.isArray(input)) {
      throw new ValidationError('El cuerpo debe ser un objeto JSON.');
    }
    if (typeof input.email !== 'string' || input.email.trim().length === 0) {
      throw new ValidationError('email es obligatorio.');
    }
    if (typeof input.password !== 'string' || input.password.length === 0) {
      throw new ValidationError('password es obligatorio.');
    }
    const email = input.email.trim().toLowerCase();
    const usuario = await this.usuarios.findByEmail(email);

    if (!usuario || !usuario.passwordHash) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    const passwordValid = await this.hasher.compare(input.password, usuario.passwordHash);
    if (!passwordValid) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    const token = this.tokens.sign({
      sub: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    return {
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    };
  }
}