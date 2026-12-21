import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  ValidationError,
} from '../../../shared/application/error/errors.js';

/**
 * @typedef {import('../ports/in/CancelReservaPort.js').CancelReservaInput} CancelReservaInput
 * @typedef {import('../ports/in/CancelReservaPort.js').CancelReservaOutput} CancelReservaOutput
 * @typedef {import('../ports/out/ReservaRepositoryPort.js').ReservaRepositoryPort} ReservaRepositoryPort
 */

export class CancelReservaUseCase {
  /**
   * @param {ReservaRepositoryPort} reservaRepository
   */
  constructor(reservaRepository) {
    this.reservaRepository = reservaRepository;
  }

  /**
   * @param {CancelReservaInput} input
   * @returns {Promise<CancelReservaOutput>}
   */
  async execute(input) {
    if (!input || typeof input.reservaId !== 'string' || input.reservaId.trim().length === 0) {
      throw new ValidationError('reservaId es obligatorio.');
    }
    if (!input.usuarioId || typeof input.usuarioId !== 'string') {
      throw new ValidationError('usuarioId es obligatorio.');
    }

    const reservaId = input.reservaId.trim();
    const reserva = await this.reservaRepository.findById(reservaId);
    if (!reserva) {
      throw new NotFoundError('Reserva no encontrada.');
    }

    if (reserva.usuarioId !== input.usuarioId) {
      throw new ForbiddenError('No tienes permiso para cancelar esta reserva.');
    }

    if (reserva.estado === 'CONFIRMADA') {
      throw new ConflictError(
        'Regla R-03: No se permite cancelar una reserva que ya fue pagada y confirmada.'
      );
    }

    await this.reservaRepository.deleteById(reservaId);
    return {
      id: reservaId,
      cancelada: true,
      message: 'Bloqueo temporal cancelado y asientos liberados.',
    };
  }
}