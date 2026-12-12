import { PostgresPeliculaAdapter } from '../adapters/out/database/PostgresPeliculaAdapter.js';
import { InMemoryPeliculaAdapter } from '../adapters/out/memory/InMemoryPeliculaAdapter.js';
import { CryptoIdGenerator } from '../adapters/out/system/CryptoIdGenerator.js';
import { CreatePeliculaUseCase } from '../application/casos-de-uso/CreatePeliculaUseCase.js';
import { ListPeliculasUseCase } from '../application/casos-de-uso/ListPeliculasUseCase.js';
import { PeliculaHttpController } from '../adapters/in/http/PeliculaHttpController.js';

export function createPeliculaController(
  pool,
  { useMemory = process.env.USE_MEMORY === 'true', peliculaRepository } = {}
) {
  const repository =
    peliculaRepository ??
    (useMemory ? new InMemoryPeliculaAdapter() : new PostgresPeliculaAdapter(pool));

  const idGenerator = new CryptoIdGenerator();
  const createPelicula = new CreatePeliculaUseCase(repository, idGenerator);
  const listPeliculas = new ListPeliculasUseCase(repository);

  return {
    peliculaController: new PeliculaHttpController(createPelicula, listPeliculas),
    peliculaRepository: repository,
  };
}