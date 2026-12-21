import bcrypt from 'bcrypt';

export class BcryptPasswordHasher {
  constructor(saltRounds = 10) {
    this.saltRounds = saltRounds;
  }

  /** @param {string} plainPassword */
  async hash(plainPassword) {
    return bcrypt.hash(plainPassword, this.saltRounds);
  }

  /**
   * @param {string} plainPassword
   * @param {string} passwordHash
   */
  async compare(plainPassword, passwordHash) {
    return bcrypt.compare(plainPassword, passwordHash);
  }
}