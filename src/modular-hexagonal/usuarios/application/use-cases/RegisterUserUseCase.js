import { ROLES_VALIDOS, buildUsuario } from "../../domain/usuario.js";
import {
  ConflictError,
  ValidationError,
} from "../../../shared/application/error/errors.js";

/**
 * @typedef {import('../../domain/usuario.js').Usuario} Usuario
 * @typedef {import('../ports/in/RegisterUserPort.js').RegisterUserInput} RegisterUserInput
 * @typedef {import('../ports/out/UsuarioRepositoryPort.js').UsuarioRepositoryPort} UsuarioRepositoryPort
 * @typedef {import('../ports/out/PasswordHasherPort.js').PasswordHasherPort} PasswordHasherPort
 * @typedef {import('../../../shared/application/ports/out/IdGeneratorPort.js').IdGeneratorPort} IdGeneratorPort
 */

export class RegisterUserUseCase {
  /**
   * @param {UsuarioRepositoryPort} usuarioRepository
   * @param {PasswordHasherPort} passwordHasher
   * @param {IdGeneratorPort} idGenerator
   */

  constructor(usuarioRepository, passwordHasher, idGenerator) {
    this.usuarios = usuarioRepository;
    this.hasher = passwordHasher;
    this.ids = idGenerator;
  }

  /**
   * @param {RegisterUserInput} input
   * @returns {Promise<Usuario>}
   */

  async execute(input) {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      throw new ValidationError("El cuerpo debe ser un objeto JSON.");
    }
    const allowedFields = new Set(["nombre", "email", "password", "rol"]);
    const unexpectedField = Object.keys(input).find(
      (field) => !allowedFields.has(field),
    );
    if (unexpectedField) {
      throw new ValidationError(
        `El campo ${unexpectedField} no está permitido.`,
      );
    }
    const nombre = this.requiredText(input.nombre, 'nombre');
    const email = this.validEmail(input.email);
    const password = this.validPassword(input.password);
    const rol = this.validRol(input.rol);

    const existing = await this.usuarios.findByEmail(email);
    if (existing) {
      throw new ConflictError('El correo ya se encuentra registrado.');
    }
    const passwordHash = await this.hasher.hash(password);
    const usuario = buildUsuario(this.ids.next(), {
      nombre,
      email,
      passwordHash,
      rol
    });
    return this.usuarios.create(usuario);
  }

  requiredText(value, field){
    if(typeof value !== 'string' || value.trim().length === 0){
        throw new ValidationError(`${field} es obligatorio y debe ser texto.`);
    }
    const normalized = value.trim()
    if(normalized.length > 160){
        throw new ValidationError(`${field} no puede superar 160 caracteres.`);
    }
    return normalized;
  }

  validEmail(value){
    const email = this.requiredText(value, 'email').toLowerCase()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ValidationError('email debe tener un formato válido.');
    }
    return email;
  }

  validPassword(value){
    if(typeof value !== 'string' || value.length < 6){
        throw new ValidationError('password es obligatorio y debe tener al menos 6 caracteres.');
    }
    if (value.length > 100) {
      throw new ValidationError('password no puede superar 100 caracteres.');
    }
    return value;
  }

  validRol(value) {
    if (value === undefined || value === null || value === '') {
      return 'CLIENTE';
    }
    if (typeof value !== 'string' || !ROLES_VALIDOS.includes(value)) {
      throw new ValidationError('rol debe ser CLIENTE o ADMIN.');
    }
    return /** @type {'CLIENTE' | 'ADMIN'} */ (value);
  }
}
