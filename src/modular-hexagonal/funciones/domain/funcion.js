/**
 * @typedef {Object} FuncionDetails
 * @property {string} peliculaId
 * @property {string} sala
 * @property {Date} horarioInicio
 * @property {Date} horarioFin
 * @property {number} precioEntrada
 * @property {number} capacidadTotal
 */

/**
 * @typedef {Object} Funcion
 * @property {string} id
 * @property {string} peliculaId
 * @property {string} sala
 * @property {Date} horarioInicio
 * @property {Date} horarioFin
 * @property {number} precioEntrada
 * @property {number} capacidadTotal
 * @property {Date} createdAt
 */

/**
 * @typedef {Funcion & { asientosOcupados: string[], asientosDisponibles: number }} FuncionConDisponibilidad
 */

export class InvalidFuncionDomainError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = 'InvalidFuncionDomainError';
  }
}

/**
 * @param {string} id
 * @param {FuncionDetails} details
 * @returns {Funcion}
 */
export function buildFuncion(id, details) {
  if (details.horarioFin <= details.horarioInicio) {
    throw new InvalidFuncionDomainError('horarioFin debe ser posterior a horarioInicio.');
  }
  if (typeof details.precioEntrada !== 'number' || details.precioEntrada <= 0) {
    throw new InvalidFuncionDomainError('precioEntrada debe ser mayor a 0.');
  }
  if (!Number.isInteger(details.capacidadTotal) || details.capacidadTotal <= 0) {
    throw new InvalidFuncionDomainError('capacidadTotal debe ser un entero mayor a 0.');
  }

  return {
    id,
    peliculaId: details.peliculaId,
    sala: details.sala,
    horarioInicio: details.horarioInicio,
    horarioFin: details.horarioFin,
    precioEntrada: details.precioEntrada,
    capacidadTotal: details.capacidadTotal,
    createdAt: new Date(),
  };
}