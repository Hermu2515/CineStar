import { randomUUID } from 'node:crypto';

export class CryptoIdGenerator {
  /** @returns {string} */
  next() {
    return randomUUID();
  }
}