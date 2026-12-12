/**
 * @typedef {import('../../../domain/usuario.js').Usuario} Usuario
 */
export class InMemoryUsuarioAdapter {
  /**
   * @param {Usuario[]} [usuariosIniciales]
   */
  constructor(usuariosIniciales = []) {
    /** @type {Map<string, Usuario>} */
    this.items = new Map();

    for (const usuario of usuariosIniciales) {
      this.items.set(usuario.id, usuario);
    }
  }

  /**
   * @param {Usuario} usuario
   * @returns {Promise<Usuario>}
   */
  async create(usuario) {
    this.items.set(usuario.id, usuario);
    return this.toPublicUsuario(usuario);
  }

  /**
   * @returns {Promise<Usuario[]>}
   */
  async findAll() {
    return [...this.items.values()]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime() || a.id.localeCompare(b.id))
      .map((u) => this.toPublicUsuario(u));
  }

  /**
   * @param {string} email
   * @returns {Promise<Usuario | null>}
   */
  async findByEmail(email) {
    for (const usuario of this.items.values()) {
      if (usuario.email === email) {
        return { ...usuario };
      }
    }
    return null;
  }

  /**
   * @param {string} id
   * @returns {Promise<Usuario | null>}
   */
  async findById(id) {
    const usuario = this.items.get(id);
    return usuario ? this.toPublicUsuario(usuario) : null;
  }

  /**
   * @param {Usuario} usuario
   * @returns {Usuario}
   */
  toPublicUsuario(usuario) {
    const { passwordHash: _ignored, ...publicData } = usuario;
    return publicData;
  }
}
