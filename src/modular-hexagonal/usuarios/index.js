import { PostgresUsuarioAdapter } from "./adapters/out/database/PostgresUsuarioAdapter.js";
import { InMemoryUsuarioAdapter } from "./adapters/out/memory/InMemoryUsuarioAdapter.js";
import { CryptoIdGenerator } from "../shared/adapters/out/system/CryptoIdGenerator.js";
import { BcryptPasswordHasher } from "./adapters/out/security/BcryptPasswordHasher.js";
import { JwtTokenGenerator } from "./adapters/out/security/JwtTokenGenerator.js";
import { RegisterUserUseCase } from "./application/use-cases/RegisterUserUseCase.js";
import { LoginUserUseCase } from "./application/use-cases/LoginUserUseCase.js";
import { GetUsuariosUseCase } from "./application/use-cases/GetUsuariosUseCase.js";
import { AuthHttpController } from "./adapters/in/http/AuthHttpController.js";
import { createAuthHexagonalRoutes } from "./adapters/in/http/authRoutes.js";
import { createAuthMiddlewares } from "../adapters/in/http/authMiddleware.js";

/**
 * @param {import('pg').Pool} pool
 * @param {string} jwtSecret
 * @param {{ useMemory?: boolean }} [opciones]
 */

export function crearModuloUsuarios(
  pool,
  jwtSecret,
  { useMemory = process.env.USE_MEMORY === "true" } = {},
) {
  const repository = useMemory
    ? new InMemoryUsuarioAdapter()
    : new PostgresUsuarioAdapter(pool);

  const idGenerator = new CryptoIdGenerator();
  const passwordHasher = new BcryptPasswordHasher();
  const tokenGenerator = new JwtTokenGenerator(jwtSecret);

  const registerUserUseCase = new RegisterUserUseCase(
    repository,
    passwordHasher,
    idGenerator,
  );
  const loginUserUseCase = new LoginUserUseCase(
    repository,
    passwordHasher,
    tokenGenerator,
  );
  const getUsuariosUseCase = new GetUsuariosUseCase(repository);

  const { authenticateToken, requireAdmin } =
    createAuthMiddlewares(tokenGenerator);
  return {
    api: {
      registrar: (input) => registerUserUseCase.execute(input),
      login: (input) => loginUserUseCase.execute(input),
      listar: () => getUsuariosUseCase.execute(),
      obtenerPorId: (id) => repository.findById(id),
    },
    middlewares: {
      authenticateToken,
      requireAdmin,
    },
    crearRutas: () => {
      const controller = new AuthHttpController(
        registerUserUseCase,
        loginUserUseCase,
        getUsuariosUseCase,
      );
      return createAuthHexagonalRoutes(
        controller,
        authenticateToken,
        requireAdmin,
      );
    },
  };
}
