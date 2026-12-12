import { Router } from 'express';

/**
 * @param {import('./PeliculaHttpController.js').PeliculaHttpController} controller
 * @param {import('express').RequestHandler[]} [adminMiddlewares]
 */
export function createPeliculaHexagonalRoutes(controller, adminMiddlewares = []) {
  const router = Router();

  router.get('/peliculas', controller.list);
  router.post('/peliculas', ...adminMiddlewares, controller.create);

  return router;
}