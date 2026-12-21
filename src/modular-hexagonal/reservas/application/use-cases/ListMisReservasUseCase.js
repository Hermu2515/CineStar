import { ValidationError } from '../../../shared/application/error/errors.js';

/**
 * @typedef {import('../../domain/reserva.js').Reserva} Reserva
 * @typedef {import('../ports/out/ReservaRepositoryPort.js').ReservaRepositoryPort} ReservaRepositoryPort
 */

export class ListMisReservasUseCase {
  /**
   * @param {ReservaRepositoryPort} reservaRepository
   */
  constructor(reservaRepository) {
    this.reservaRepository = reservaRepository;
  }

  /**
   * @param {string} usuarioId
   * @returns {Promise<Reserva[]>}
   */
  async execute(usuarioId) {
    if (typeof usuarioId !== 'string' || usuarioId.trim().length === 0) {
      throw new ValidationError('usuarioId es obligatorio.');
    }
    return this.reservaRepository.findByUsuarioId(usuarioId.trim());
  }
}