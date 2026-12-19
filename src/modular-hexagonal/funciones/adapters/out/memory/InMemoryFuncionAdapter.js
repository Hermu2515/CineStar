/**
 * @typedef {import('../../../domain/funcion').Funcion} Funcion
 */

export class InMemoryFuncionAdapter {
  /**
   * @param {Funcion[]} [funcionesIniciales]
   */
  constructor(funcionesIniciales = []) {
    /**
     * @type {Map<string, Funcion>}
     */
    this.items = new Map();

    for (const funcion of funcionesIniciales) {
      this.items.set(funcion.id, funcion);
    }
  }

  /**
   * @param {Funcion} funcion
   * @returns {Promise<Funcion>}
   */

  async create(funcion) {
    this.items.set(funcion.id, funcion);
    return funcion;
  }

  /**
   * @returns {Promise<Funcion[]>}
   */
  async findAll() {
    return [...this.items.values()].sort(
      (a, b) =>
        new Date(a.horarioInicio).getTime() -
          new Date(b.horarioInicio).getTime() || a.id.localeCompare(b.id),
    );
  }

  /**
   * @param {string} id
   * @returns {Promise<Funcion | null>}
   */
  async findById(id) {
    return this.items.get(id) ?? null;
  }
}
