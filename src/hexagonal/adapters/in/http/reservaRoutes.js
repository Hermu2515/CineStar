import { Router } from 'express';

/**
 * @param {import('./ReservaHttpController.js').ReservaHttpController} controller
 * @param {import('express').RequestHandler} authenticateToken
 */
export function createReservaHexagonalRoutes(controller, authenticateToken) {
  const router = Router();

  router.get('/reservas/mias', authenticateToken, controller.listMias);
  router.post('/reservas', authenticateToken, controller.create);
  router.patch('/reservas/:id/confirmar', authenticateToken, controller.confirm);
  router.delete('/reservas/:id', authenticateToken, controller.cancel);

  return router;
}