import express from 'express';
import { createPeliculaController } from './hexagonal/bootstrap/peliculasBootstrap.js';
import { createPeliculaHexagonalRoutes } from './hexagonal/adapters/in/http/peliculaRoutes.js';
import { errorHandler } from './hexagonal/adapters/in/http/errorHandler.js';

export function createApp(pool, _jwtSecret) {
  const app = express();

  app.use(express.json());
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

  const peliculaController = createPeliculaController(pool);
  app.use('/api', createPeliculaHexagonalRoutes(peliculaController));

  app.use(errorHandler);

  return app;
}