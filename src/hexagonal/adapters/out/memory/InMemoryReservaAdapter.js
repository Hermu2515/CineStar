/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

export class InMemoryReservaAdapter {
  /**
   * @param {Reserva[]} [reservasIniciales]
   */
  constructor(reservasIniciales = []) {
    /** @type {Map<string, Reserva>} */
    this.items = new Map();

    for (const reserva of reservasIniciales) {
      this.items.set(reserva.id, { ...reserva, asientos: [...reserva.asientos] });
    }
  }

  /**
   * @param {Reserva} reserva
   * @returns {Promise<Reserva>}
   */
  async create(reserva) {
    const copia = { ...reserva, asientos: [...reserva.asientos] };
    this.items.set(copia.id, copia);
    return { ...copia, asientos: [...copia.asientos] };
  }

  /**
   * @returns {Promise<Reserva[]>}
   */
  async findAll() {
    return [...this.items.values()]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
          a.id.localeCompare(b.id)
      )
      .map((r) => ({ ...r, asientos: [...r.asientos] }));
  }

  /**
   * @param {string} id
   * @returns {Promise<Reserva | null>}
   */
  async findById(id) {
    const reserva = this.items.get(id);
    return reserva ? { ...reserva, asientos: [...reserva.asientos] } : null;
  }

  /**
   * @param {string} usuarioId
   * @returns {Promise<Reserva[]>}
   */
  async findByUsuarioId(usuarioId) {
    return [...this.items.values()]
      .filter((r) => r.usuarioId === usuarioId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
          a.id.localeCompare(b.id)
      )
      .map((r) => ({ ...r, asientos: [...r.asientos] }));
  }

  /**
   * @param {string} id
   * @returns {Promise<Reserva | null>}
   */
  async confirm(id) {
    const existente = this.items.get(id);
    if (!existente) {
      return null;
    }
    const actualizada = { ...existente, estado: /** @type {'CONFIRMADA'} */ ('CONFIRMADA') };
    this.items.set(id, actualizada);
    return { ...actualizada, asientos: [...actualizada.asientos] };
  }

  /**
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  async deleteById(id) {
    return this.items.delete(id);
  }
}