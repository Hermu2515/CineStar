export const BLOQUEO_MINUTOS = 5;

/**
 * @typedef {Object} ReservaDetails
 * @property {string} usuarioId
 * @property {string} funcionId
 * @property {string[]} asientos
 * @property {number} total
 */

/**
 * @typedef {Object} Reserva
 * @property {string} id
 * @property {string} usuarioId
 * @property {string} funcionId
 * @property {string[]} asientos
 * @property {number} total
 * @property {'BLOQUEADA' | 'CONFIRMADA'} estado
 * @property {Date} expiraEn
 * @property {Date} createdAt
 */

export class InvalidReservaDomainError extends Error{
    /**@param {string} message */
    constructor(message){
        super(message)
        this.name = 'InvalidReservaDomainError';
    }

/**
 * @param {string} id
 * @param {ReservaDetails} details
 * @returns {Reserva}
 */

}

export function buildReserva(id, details) {
    if (!Array.isArray(details.asientos) || details.asientos.length === 0) {
    throw new InvalidReservaDomainError('La reserva debe incluir al menos un asiento.');
  }
  if (typeof details.total !== 'number' || details.total <= 0) {
    throw new InvalidReservaDomainError('El total de la reserva debe ser mayor a 0.');
  }
  
  const createdAt = new Date()
  const expiraEn = new Date(createdAt.getTime()+BLOQUEO_MINUTOS*60*1000);

  return {
    id,
    usuarioId: details.usuarioId,
    funcionId: details.funcionId,
    asientos: [...details.asientos],
    total: details.total,
    estado: 'BLOQUEADA',
    expiraEn,
    createdAt
  }
}