import { Router } from 'express';

export function createPeliculaHexagonalRoutes(controller) {
  const router = Router();

  router.get('/peliculas', (request, response, next) => {
    void controller.list(request, response, next);
  });

  return router;
}