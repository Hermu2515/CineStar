import { PostgresReservaAdapter } from './adapters/out/database/PostgresReservaAdapter.js';
import { InMemoryReservaAdapter } from './adapters/out/memory/InMemoryReservaAdapter.js';
import { CryptoIdGenerator } from '../shared/adapters/out/system/CryptoIdGenerator.js';
import { CreateReservaUseCase } from './application/use-cases/CreateReservaUseCase.js';
import { ConfirmReservaUseCase } from './application/use-cases/ConfirmReservaUseCase.js';
import { CancelReservaUseCase } from './application/use-cases/CancelReservaUseCase.js';
import { ListMisReservasUseCase } from './application/use-cases/ListMisReservasUseCase.js';
import { ReservaHttpController } from './adapters/in/http/ReservaHttpController.js';
import { createReservaHexagonalRoutes } from './adapters/in/http/reservaRoutes.js';

/**
 * @param {import('pg').Pool} pool
 * @param {{
 *   useMemory?: boolean,
 *   reservaRepository?: import('./application/ports/out/ReservaRepositoryPort.js').ReservaRepositoryPort,
 *   funcionesReader: { findById: (id: string) => Promise<any> },
 *   peliculasReader: { findById: (id: string) => Promise<any> }
 * }} opciones
 */
export function crearModuloReservas(
  pool,
  {
    useMemory = process.env.USE_MEMORY === 'true',
    reservaRepository,
    funcionesReader,
    peliculasReader,
  }
) {
  const repository =
    reservaRepository ??
    (useMemory ? new InMemoryReservaAdapter() : new PostgresReservaAdapter(pool));

  const idGenerator = new CryptoIdGenerator();

  const createReservaUseCase = new CreateReservaUseCase(
    repository,
    funcionesReader,
    peliculasReader,
    idGenerator
  );
  const confirmReservaUseCase = new ConfirmReservaUseCase(repository);
  const cancelReservaUseCase = new CancelReservaUseCase(repository);
  const listMisReservasUseCase = new ListMisReservasUseCase(repository);

  return {
    api: {
      crear: (input) => createReservaUseCase.execute(input),
      confirmar: (input) => confirmReservaUseCase.execute(input),
      cancelar: (input) => cancelReservaUseCase.execute(input),
      listarPorUsuario: (usuarioId) => listMisReservasUseCase.execute(usuarioId),
      listarTodas: () => repository.findAll(),
      obtenerPorId: (id) => repository.findById(id),
    },
    crearRutas: ({
      confirmPort = confirmReservaUseCase,
      authenticateToken,
    } = {}) => {
      const controller = new ReservaHttpController(
        createReservaUseCase,
        confirmPort,
        cancelReservaUseCase,
        listMisReservasUseCase
      );
      return createReservaHexagonalRoutes(controller, authenticateToken);
    },
  };
}