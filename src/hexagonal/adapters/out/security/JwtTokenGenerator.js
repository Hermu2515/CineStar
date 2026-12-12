import jwt from 'jsonwebtoken';
/**
 * @typedef {import('../../../application/ports/out/TokenGeneratorPort.js').WebToken} WebToken
 */

export class JwtTokenGenerator {
  /**
   * @param {string} jwtSecret
   * @param {string} [expiresIn]
   */
  constructor(jwtSecret, expiresIn = '2h') {
    this.jwtSecret = jwtSecret;
    this.expiresIn = expiresIn;
  }
  /**
   * @param {WebToken} payload
   * @returns {string}
   */
  sign(payload) {
    return jwt.sign(payload, this.jwtSecret, { expiresIn: this.expiresIn });
  }

  /**
   * @param {string} token
   * @returns {WebToken}
   */
  verify(token) {
    return /** @type {TokenPayload} */ (jwt.verify(token, this.jwtSecret));
  }
}
