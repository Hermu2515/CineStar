import { PostgresPeliculaAdapter } from './adapters/out/database/PostgresPeliculaAdapter.js';
import { InMemoryPeliculaAdapter } from './adapters/out/memory/InMemoryPeliculaAdapter.js';
import { CryptoIdGenerator } from '../shared/adapters/out/system/CryptoIdGenerator.js';
import { CreatePeliculaUseCase } from './application/use-cases/CreatePeliculaUseCase.js';
import { ListPeliculasUseCase } from './application/use-cases/ListPeliculasUseCase.js';
import { PeliculaHttpController } from './adapters/in/http/PeliculaHttpController.js';
import { createPeliculaHexagonalRoutes } from './adapters/in/http/peliculaRoutes.js';

/**
 * @param {import('pg').Pool} pool
 * @param {{ useMemory?: boolean, peliculaRepository?: import('./application/ports/out/PeliculaRepositoryPort.js').PeliculaRepositoryPort }} [opciones]
 */
export function crearModuloPeliculas(
  pool,
  { useMemory = process.env.USE_MEMORY === 'true', peliculaRepository } = {}
) {
  const repository =
    peliculaRepository ??
    (useMemory ? new InMemoryPeliculaAdapter() : new PostgresPeliculaAdapter(pool));

  const idGenerator = new CryptoIdGenerator();
  const createPeliculaUseCase = new CreatePeliculaUseCase(repository, idGenerator);
  const listPeliculasUseCase = new ListPeliculasUseCase(repository);

  return {
    api: {
      crear: (input) => createPeliculaUseCase.execute(input),
      listar: (filters) => listPeliculasUseCase.execute(filters),
      obtenerPorId: (id) => repository.findById(id),
    },
    crearRutas: ({ createPort = createPeliculaUseCase, adminMiddlewares = [] } = {}) => {
      const controller = new PeliculaHttpController(createPort, listPeliculasUseCase);
      return createPeliculaHexagonalRoutes(controller, adminMiddlewares);
    },
  };
}