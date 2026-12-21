import { ForbiddenError, UnauthorizedError } from '../../../../shared/application/error/error.js';

/**
 * @param {import('../../../application/ports/out/TokenGeneratorPort.js').TokenGeneratorPort} tokenGenerator
 */
export function createAuthMiddlewares(tokenGenerator) {
  function authenticateToken(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new UnauthorizedError('Token de autenticación requerido.'));
    }

    const token = authHeader.slice(7).trim();
    try {
      req.user = tokenGenerator.verify(token);
      return next();
    } catch {
      return next(new UnauthorizedError('Token inválido o expirado.'));
    }
  }

  function requireAdmin(req, _res, next) {
    if (!req.user || req.user.rol !== 'ADMIN') {
      return next(new ForbiddenError('Acceso denegado: se requiere rol ADMIN.'));
    }
    return next();
  }

  return { authenticateToken, requireAdmin };
}