import { PostgresReservaAdapter } from '../adapters/out/database/PostgresReservaAdapter.js';
import { InMemoryReservaAdapter } from '../adapters/out/memory/InMemoryReservaAdapter.js';
import { PostgresFuncionAdapter } from '../adapters/out/database/PostgresFuncionAdapter.js';
import { InMemoryFuncionAdapter } from '../adapters/out/memory/InMemoryFuncionAdapter.js';
import { PostgresPeliculaAdapter } from '../adapters/out/database/PostgresPeliculaAdapter.js';
import { InMemoryPeliculaAdapter } from '../adapters/out/memory/InMemoryPeliculaAdapter.js';
import { CryptoIdGenerator } from '../adapters/out/system/CryptoIdGenerator.js';
import { CreateReservaUseCase } from '../application/casos-de-uso/CreateReservaUseCase.js';
import { ConfirmReservaUseCase } from '../application/casos-de-uso/ConfirmReservaUseCase.js';
import { CancelReservaUseCase } from '../application/casos-de-uso/CancelReservaUseCase.js';
import { ListMisReservasUseCase } from '../application/casos-de-uso/ListMisReservasUseCase.js';
import { ReservaHttpController } from '../adapters/in/http/ReservaHttpController.js';

export function createReservaController(
  pool,
  {
    useMemory = process.env.USE_MEMORY === 'true',
    funcionRepository,
    peliculaRepository,
    reservaRepository,
  } = {}
) {
  const reservas =
    reservaRepository ??
    (useMemory ? new InMemoryReservaAdapter() : new PostgresReservaAdapter(pool));

  const funciones =
    funcionRepository ??
    (useMemory ? new InMemoryFuncionAdapter() : new PostgresFuncionAdapter(pool));

  const peliculas =
    peliculaRepository ??
    (useMemory ? new InMemoryPeliculaAdapter() : new PostgresPeliculaAdapter(pool));

  const idGenerator = new CryptoIdGenerator();

  const createReserva = new CreateReservaUseCase(reservas, funciones, peliculas, idGenerator);
  const confirmReserva = new ConfirmReservaUseCase(reservas);
  const cancelReserva = new CancelReservaUseCase(reservas);
  const listMisReservas = new ListMisReservasUseCase(reservas);

  return {
    reservaController: new ReservaHttpController(
      createReserva,
      confirmReserva,
      cancelReserva,
      listMisReservas
    ),
    reservaRepository: reservas,
  };
}