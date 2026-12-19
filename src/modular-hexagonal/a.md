src/modular-hexagonal/
├── adapters/
│   └── in/
│       └── http/
│           ├── authMiddleware.js
│           └── errorHandler.js
│
├── application/
│   └── use-cases/                         ← Orquestadores entre módulos
│       ├── flujo-reserva.js               ← funciones + reservas + notificaciones
│       ├── flujo-crear-pelicula.js        ← peliculas + notificaciones
│       └── flujo-crear-funcion.js         ← peliculas + funciones + notificaciones
│
├── bootstrap/
│   ├── componer.js                        ← Une los index.js de los 5 módulos y arma las rutas
│   └── http-app.js                        ← Configuración técnica de Express (JSON, 404, errorHandler)
│
├── shared/                                ← Piezas transversales compartidas
│   ├── application/
│   │   ├── error/
│   │   │   └── errors.js
│   │   └── ports/out/
│   │       └── IdGeneratorPort.js
│   └── adapters/out/system/
│       └── CryptoIdGenerator.js
│
├── usuarios/
│   ├── domain/
│   │   └── usuario.js
│   ├── application/
│   │   ├── ports/
│   │   │   ├── in/
│   │   │   │   ├── GetUsuariosPort.js
│   │   │   │   ├── LoginUserPort.js
│   │   │   │   └── RegisterUserPort.js
│   │   │   └── out/
│   │   │       ├── UsuarioRepositoryPort.js
│   │   │       ├── PasswordHasherPort.js
│   │   │       └── TokenGeneratorPort.js
│   │   └── use-cases/
│   │       ├── GetUsuariosUseCase.js
│   │       ├── LoginUserUseCase.js
│   │       └── RegisterUserUseCase.js
│   ├── adapters/
│   │   ├── in/http/
│   │   │   ├── AuthHttpController.js
│   │   │   └── authRoutes.js
│   │   └── out/
│   │       ├── database/
│   │       │   └── PostgresUsuarioAdapter.js
│   │       ├── memory/
│   │       │   └── InMemoryUsuarioAdapter.js
│   │       └── security/
│   │           ├── BcryptPasswordHasher.js
│   │           └── JwtTokenGenerator.js
│   └── index.js                           ← API pública del módulo
│
├── peliculas/
│   ├── domain/
│   │   └── pelicula.js
│   ├── application/
│   │   ├── ports/
│   │   │   ├── in/
│   │   │   │   ├── CreatePeliculaPort.js
│   │   │   │   └── ListPeliculasPort.js
│   │   │   └── out/
│   │   │       └── PeliculaRepositoryPort.js
│   │   └── use-cases/
│   │       ├── CreatePeliculaUseCase.js
│   │       └── ListPeliculasUseCase.js
│   ├── adapters/
│   │   ├── in/http/
│   │   │   ├── PeliculaHttpController.js
│   │   │   └── peliculaRoutes.js
│   │   └── out/
│   │       ├── database/
│   │       │   └── PostgresPeliculaAdapter.js
│   │       └── memory/
│   │           └── InMemoryPeliculaAdapter.js
│   └── index.js                           ← API pública (expone también consulta por id)
│
├── funciones/
│   ├── domain/
│   │   └── funcion.js
│   ├── application/
│   │   ├── ports/
│   │   │   ├── in/
│   │   │   │   ├── CreateFuncionPort.js
│   │   │   │   └── ListFuncionesPort.js
│   │   │   └── out/
│   │   │       └── FuncionRepositoryPort.js
│   │   └── use-cases/
│   │       ├── CreateFuncionUseCase.js
│   │       └── ListFuncionesUseCase.js
│   ├── adapters/
│   │   ├── in/http/
│   │   │   ├── FuncionHttpController.js
│   │   │   └── funcionRoutes.js
│   │   └── out/
│   │       ├── database/
│   │       │   └── PostgresFuncionAdapter.js
│   │       └── memory/
│   │           └── InMemoryFuncionAdapter.js
│   └── index.js                           ← API pública (expone también consulta por id/película)
│
├── reservas/
│   ├── domain/
│   │   └── reserva.js
│   ├── application/
│   │   ├── ports/
│   │   │   ├── in/
│   │   │   │   ├── CancelReservaPort.js
│   │   │   │   ├── ConfirmReservaPort.js
│   │   │   │   ├── CreateReservaPort.js
│   │   │   │   └── ListMisReservasPort.js
│   │   │   └── out/
│   │   │       └── ReservaRepositoryPort.js
│   │   └── use-cases/
│   │       ├── CancelReservaUseCase.js
│   │       ├── ConfirmReservaUseCase.js
│   │       ├── CreateReservaUseCase.js
│   │       └── ListMisReservasUseCase.js
│   ├── adapters/
│   │   ├── in/http/
│   │   │   ├── ReservaHttpController.js
│   │   │   └── reservaRoutes.js
│   │   └── out/
│   │       ├── database/
│   │       │   └── PostgresReservaAdapter.js
│   │       └── memory/
│   │           └── InMemoryReservaAdapter.js
│   └── index.js                           ← API pública del módulo
│
├── notificaciones/                        ← Módulo nuevo
│   ├── domain/
│   │   └── notificacion.js
│   ├── application/
│   │   ├── ports/
│   │   │   ├── in/
│   │   │   │   └── NotificacionesPort.js
│   │   │   └── out/
│   │   │       └── NotificacionesRepositoryPort.js
│   │   └── use-cases/
│   │       └── ServicioNotificacionesUseCase.js
│   ├── adapters/
│   │   └── out/
│   │       ├── database/
│   │       │   └── PostgresNotificacionAdapter.js
│   │       └── memory/
│   │           └── InMemoryNotificacionAdapter.js
│   └── index.js                           ← API pública del módulo
│
└── main.js                                ← Punto de entrada (pool de pg, .env, componer, listen)