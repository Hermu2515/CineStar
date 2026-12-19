import { PostgresFuncionAdapter } from './adapters/out/database/PostgresFuncionAdapter.js';
import { InMemoryFuncionAdapter } from './adapters/out/memory/InMemoryFuncionAdapter.js';
import { CryptoIdGenerator } from '../shared/adapters/out/system/CryptoIdGenerator.js';
import { CreateFuncionUseCase } from './application/use-cases/CreateFuncionUseCase.js';
import { ListFuncionesUseCase } from './application/use-cases/ListFuncionesUseCase.js';
import { FuncionHttpController } from './adapters/in/http/FuncionHttpController.js';
import { createFuncionHexagonalRoutes } from './adapters/in/http/funcionRoutes.js';

/**
 * @param {import('pg').Pool} pool
 * @param {{
 *   useMemory?: boolean,
 *   funcionRepository?: import('./application/ports/out/FuncionRepositoryPort.js').FuncionRepositoryPort,
 *   peliculasReader: { findById: (id: string) => Promise<any> },
 *   reservasReader?: { findAll: () => Promise<any[]> }
 * }} opciones
 */
export function crearModuloFunciones(
  pool,
  {
    useMemory = process.env.USE_MEMORY === 'true',
    funcionRepository,
    peliculasReader,
    reservasReader = { findAll: async () => [] },
  }
) {
  const repository =
    funcionRepository ??
    (useMemory ? new InMemoryFuncionAdapter() : new PostgresFuncionAdapter(pool));

  const idGenerator = new CryptoIdGenerator();
  const createFuncionUseCase = new CreateFuncionUseCase(repository, peliculasReader, idGenerator);
  const listFuncionesUseCase = new ListFuncionesUseCase(repository, reservasReader);

  return {
    api: {
      crear: (input) => createFuncionUseCase.execute(input),
      listar: (filters) => listFuncionesUseCase.execute(filters),
      obtenerPorId: (id) => repository.findById(id),
      buscarPorPelicula: async (peliculaId) => {
        const todas = await repository.findAll();
        return todas.filter((f) => f.peliculaId === peliculaId);
      },
    },
    crearRutas: ({ createPort = createFuncionUseCase, adminMiddlewares = [] } = {}) => {
      const controller = new FuncionHttpController(createPort, listFuncionesUseCase);
      return createFuncionHexagonalRoutes(controller, adminMiddlewares);
    },
  };
}