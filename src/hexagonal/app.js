import express from 'express';
import { createAuthController } from './bootstrap/authBootstrap.js';
import { createAuthHexagonalRoutes } from './adapters/in/http/authRoutes.js';
import { createPeliculaController } from './bootstrap/peliculasBootstrap.js';
import { createPeliculaHexagonalRoutes } from './adapters/in/http/peliculaRoutes.js';
import { createFuncionController } from './bootstrap/funcionesBootstrap.js';
import { createFuncionHexagonalRoutes } from './adapters/in/http/funcionRoutes.js';
import { createReservaController } from './bootstrap/reservasBootstrap.js';
import { createReservaHexagonalRoutes } from './adapters/in/http/reservaRoutes.js';
import { errorHandler } from './adapters/in/http/errorHandler.js';

export function createApp(pool, jwtSecret) {
  const app = express();

  app.use(express.json());
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

  const { authController, authenticateToken, requireAdmin } = createAuthController(pool, jwtSecret);
  const { peliculaController, peliculaRepository } = createPeliculaController(pool);

  /** @type {import('./application/ports/out/ReservaRepositoryPort.js').ReservaRepositoryPort} */
  let sharedReservaRepository;

  const { funcionController, funcionRepository } = createFuncionController(pool, {
    peliculaRepository,
    reservaRepository: { findAll: () => sharedReservaRepository.findAll() },
  });

  const { reservaController, reservaRepository } = createReservaController(pool, {
    funcionRepository,
    peliculaRepository,
  });
  sharedReservaRepository = reservaRepository;

  app.use('/api', createAuthHexagonalRoutes(authController, authenticateToken, requireAdmin));
  app.use(
    '/api',
    createPeliculaHexagonalRoutes(peliculaController, [authenticateToken, requireAdmin])
  );
  app.use(
    '/api',
    createFuncionHexagonalRoutes(funcionController, [authenticateToken, requireAdmin])
  );
  app.use('/api', createReservaHexagonalRoutes(reservaController, authenticateToken));

  app.use(errorHandler);

  return app;
}