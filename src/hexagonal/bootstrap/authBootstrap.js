import { PostgresUsuarioAdapter } from '../adapters/out/database/PostgresUsuarioAdapter.js';
import { InMemoryUsuarioAdapter } from '../adapters/out/memory/InMemoryUsuarioAdapter.js';
import { CryptoIdGenerator } from '../adapters/out/system/CryptoIdGenerator.js';
import { BcryptPasswordHasher } from '../adapters/out/security/BcryptPasswordHasher.js';
import { JwtTokenGenerator } from '../adapters/out/security/JwtTokenGenerator.js';
import { RegisterUserUseCase } from '../application/casos-de-uso/RegisterUserUseCase.js';
import { LoginUserUseCase } from '../application/casos-de-uso/LoginUserUseCase.js';
import { GetUsuariosUseCase } from '../application/casos-de-uso/GetUsuariosUseCase.js';
import { AuthHttpController } from '../adapters/in/http/AuthHttpController.js';
import { createAuthMiddlewares } from '../adapters/in/http/authMiddleware.js';

export function createAuthController(
  pool,
  jwtSecret,
  { useMemory = process.env.USE_MEMORY === 'true' } = {}
) {
  const repository = useMemory
    ? new InMemoryUsuarioAdapter()
    : new PostgresUsuarioAdapter(pool);

  const idGenerator = new CryptoIdGenerator();
  const passwordHasher = new BcryptPasswordHasher();
  const tokenGenerator = new JwtTokenGenerator(jwtSecret);

  const registerUser = new RegisterUserUseCase(repository, passwordHasher, idGenerator);
  const loginUser = new LoginUserUseCase(repository, passwordHasher, tokenGenerator);
  const getUsuarios = new GetUsuariosUseCase(repository);

  const authController = new AuthHttpController(registerUser, loginUser, getUsuarios);
  const { authenticateToken, requireAdmin } = createAuthMiddlewares(tokenGenerator);

  return {
    authController,
    authenticateToken,
    requireAdmin,
    usuarioRepository: repository,
  };
}