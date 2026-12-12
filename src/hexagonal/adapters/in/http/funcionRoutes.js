import { Router } from 'express';

/**
 * @param {import('./FuncionHttpController.js').FuncionHttpController} controller
 * @param {import('express').RequestHandler[]} [adminMiddlewares]
 */
export function createFuncionHexagonalRoutes(controller, adminMiddlewares = []) {
  const router = Router();

  router.get('/funciones', controller.list);
  router.post('/funciones', ...adminMiddlewares, controller.create);

  return router;
}