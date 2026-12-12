import { PostgresFuncionAdapter } from '../adapters/out/database/PostgresFuncionAdapter.js';
import { InMemoryFuncionAdapter } from '../adapters/out/memory/InMemoryFuncionAdapter.js';
import { PostgresPeliculaAdapter } from '../adapters/out/database/PostgresPeliculaAdapter.js';
import { InMemoryPeliculaAdapter } from '../adapters/out/memory/InMemoryPeliculaAdapter.js';
import { CryptoIdGenerator } from '../adapters/out/system/CryptoIdGenerator.js';
import { CreateFuncionUseCase } from '../application/casos-de-uso/CreateFuncionUseCase.js';
import { ListFuncionesUseCase } from '../application/casos-de-uso/ListFuncionesUseCase.js';
import { FuncionHttpController } from '../adapters/in/http/FuncionHttpController.js';

export function createFuncionController(
  pool,
  {
    useMemory = process.env.USE_MEMORY === 'true',
    peliculaRepository,
    reservaRepository,
  } = {}
) {
  const funcionRepository = useMemory
    ? new InMemoryFuncionAdapter()
    : new PostgresFuncionAdapter(pool);

  const peliculas =
    peliculaRepository ??
    (useMemory ? new InMemoryPeliculaAdapter() : new PostgresPeliculaAdapter(pool));

  // Mientras migramos Reservas en el siguiente paso, si no se pasa reservaRepository usa una lista vacía
  const reservas = reservaRepository ?? { findAll: async () => [] };

  const idGenerator = new CryptoIdGenerator();
  const createFuncion = new CreateFuncionUseCase(funcionRepository, peliculas, idGenerator);
  const listFunciones = new ListFuncionesUseCase(funcionRepository, reservas);

  return {
    funcionController: new FuncionHttpController(createFuncion, listFunciones),
    funcionRepository,
  };
}