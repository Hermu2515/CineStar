import { PostgresPeliculaAdapter } from '../adapters/out/database/PostgresPeliculaAdapter.js';
import { InMemoryPeliculaAdapter } from '../adapters/out/memory/InMemoryPeliculaAdapter.js';
import { ListPeliculasUseCase } from '../application/casos-de-uso/ListPeliculasUseCase.js';
import { PeliculaHttpController } from '../adapters/in/http/PeliculaHttpController.js';
import { CryptoIdGenerator } from '../adapters/out/system/CryptoIdGenerator.js';
import { CreatePeliculaUseCase } from '../application/casos-de-uso/CreatePeliculaUseCase.js';
export function createPeliculaController(
  pool,
  { useMemory = process.env.USE_MEMORY === 'true' } = {}
) {
  const repository = useMemory
    ? new InMemoryPeliculaAdapter()
    : new PostgresPeliculaAdapter(pool);

  const idGenerator = new CryptoIdGenerator();
  const createPelicula = new CreatePeliculaUseCase(repository, idGenerator);
  const listPeliculas = new ListPeliculasUseCase(repository);

return new PeliculaHttpController(createPelicula, listPeliculas);
}