/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/**
 * @typedef {Object} ReservaRepositoryPort
 * @property {(reserva: Reserva) => Promise<Reserva>} create
 * @property {() => Promise<Reserva[]>} findAll
 * @property {(id: string) => Promise<Reserva | null>} findById
 * @property {(usuarioId: string) => Promise<Reserva[]>} findByUsuarioId
 * @property {(id: string) => Promise<Reserva | null>} confirm
 * @property {(id: string) => Promise<boolean>} deleteById
 */

export {};