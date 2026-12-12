import express from 'express';
import { createAuthController } from './hexagonal/bootstrap/authBootstrap.js';
import { createAuthHexagonalRoutes } from './hexagonal/adapters/in/http/authRoutes.js';
import { createPeliculaController } from './hexagonal/bootstrap/peliculasBootstrap.js';
import { createPeliculaHexagonalRoutes } from './hexagonal/adapters/in/http/peliculaRoutes.js';
import { createFuncionController } from './hexagonal/bootstrap/funcionesBootstrap.js';
import { createFuncionHexagonalRoutes } from './hexagonal/adapters/in/http/funcionRoutes.js';
import { errorHandler } from './hexagonal/adapters/in/http/errorHandler.js';

export function createApp(pool, jwtSecret) {
  const app = express();

  app.use(express.json());
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

  const { authController, authenticateToken, requireAdmin } = createAuthController(pool, jwtSecret);
  const { peliculaController, peliculaRepository } = createPeliculaController(pool);
  const { funcionController } = createFuncionController(pool, { peliculaRepository });

  app.use('/api', createAuthHexagonalRoutes(authController, authenticateToken, requireAdmin));
  app.use(
    '/api',
    createPeliculaHexagonalRoutes(peliculaController, [authenticateToken, requireAdmin])
  );
  app.use(
    '/api',
    createFuncionHexagonalRoutes(funcionController, [authenticateToken, requireAdmin])
  );

  app.use(errorHandler);

  return app;
}