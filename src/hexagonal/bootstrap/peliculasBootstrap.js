import { PostgresPeliculaAdapter } from '../adapters/out/database/PostgresPeliculaAdapter.js';
import { ListPeliculasUseCase } from '../application/use-cases/ListPeliculasUseCase.js';
import { PeliculaHttpController } from '../adapters/in/http/PeliculaHttpController.js';
import { createPeliculaHexagonalRoutes } from '../adapters/in/http/peliculaRoutes.js';

export function buildPeliculasHexagonalModule(pool) {
  const peliculaRepositoryPort = new PostgresPeliculaAdapter(pool);
  const listPeliculasPort = new ListPeliculasUseCase(peliculaRepositoryPort);
  const controller = new PeliculaHttpController(listPeliculasPort);

  return createPeliculaHexagonalRoutes(controller);
}