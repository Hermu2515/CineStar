import { Router } from 'express';

/**
 * @param {import('./AuthHttpController.js').AuthHttpController} controller
 * @param {import('express').RequestHandler} authenticateToken
 * @param {import('express').RequestHandler} requireAdmin
 */
export function createAuthHexagonalRoutes(controller, authenticateToken, requireAdmin) {
  const router = Router();

  router.post('/auth/register', controller.register);
  router.post('/auth/login', controller.login);
  router.get('/auth/users', authenticateToken, requireAdmin, controller.getAll);

  return router;
}