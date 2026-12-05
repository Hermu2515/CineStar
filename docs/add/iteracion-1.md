# Criterio 3 · Registro de la primera iteración ADD

> Completen esta plantilla en Markdown. Sustituyan las instrucciones entre corchetes. Esta entrega documenta el diseño de una iteración; no exige implementar el módulo. Pueden adjuntar un diagrama sencillo, pero la explicación escrita es obligatoria.

## Datos del equipo

- **Proyecto:** CineStar
- **Integrantes:** Andrés Ignacio Hernández Muñoz
- **Repositorio y rama/commit:** https://github.com/Hermu2515/CineStar.git
- **Fecha:** 04/12/2026
- **Iteración:** 1
- **Módulo o elemento seleccionado:** Módulo de Gestión de Reservas

## 1. Propósito y alcance de esta iteración

**¿Qué problema de diseño van a atender en esta iteración y qué parte del proyecto van a refinar?**

En esta primera iteración se realiza la descomposición de un único módulo a partir del monolito de CineStar (Node.js y PostgreSQL): el Módulo de Gestión de Reservas. Su propósito es resolver el flujo de creación, bloqueo temporal de asientos y confirmación de reservas bajo concurrencia (QA-01, CU-01), aplicando la exigencia de usuario autenticado (R-02) e impidiendo la cancelación de reservas confirmadas (R-03), estructurando sus componentes internos con alta cohesión y bajo acoplamiento. Quedan dentro de esta iteración los casos de uso de creación (CreateReservaService), confirmación (ConfirmReservaService), cancelación previa a confirmación (CancelReservaService) y consulta de reservas propias (ListMisReservasService) junto con su controlador, entidad de dominio y repositorio; quedan fuera los servicios de registro e inicio de sesión (RegisterUserService, LoginUserService, GetUsuarioService  QA-02), la gestión y consulta de películas y funciones (CU-02, CU-03, QA-05) y la recuperación ante caídas de base de datos (QA-04), que se abordarán en iteraciones posteriores.

## 2. Driver arquitectónico que guiará la iteración

Seleccionen un driver priorizado del proyecto. Puede ser un **atributo de calidad**, un requerimiento funcional/caso de uso primario o una restricción técnica o de negocio. Debe existir en el documento de drivers o árbol de utilidad del proyecto; si lo ajustan, expliquen por qué.

- **ID y nombre del driver:** **QA-01** Usabilidad(Eficiencia en la reserva)
- **Tipo:** Atributo de Calidad
- **Fuente:** Fuente principal **F-01**(Clientes/Espectadores), respaldado por **F-02** (Administrador de Cine) y **F-03** (IEE STD 830/SRS de referenci)
- **Prioridad e importancia:** CRÍTICA** (Rama Usabilidad → Eficiencia en la reserva del Árbol de Utilidad). Razón del ajuste: De forma inicial se asignó una importancia de negocio **Alta** y riesgo técnico **Medio**; sin embargo, al ser la funcionalidad base del sistema, se reajustó a importancia de negocio **Muy Alta** y riesgo técnico **Alto**, ya que si falla el flujo de reservas los usuarios únicamente podrían consultar películas sin poder ejecutar la acción principal que genera valor y monetización para el cine.
- **Riesgo o incertidumbre:** Alto riesgo de abandono del cliente o reservas duplicadas en hora pico de preventa si dos usuarios seleccionan el mismo asiento de forma simultánea. Aunque el sistema aplica un bloqueo temporal de 5 minutos al crear la reserva, liberando automáticamente los asientos si no se confirma dentro de ese plazo, existe incertidumbre técnica sobre cómo garantizar la validación atómica y expiración de estos bloqueos concurrentes en Node.js y PostgreSQL sin degradar el tiempo de respuesta ni saturar el pool de conexiones local

### 2.1 Si eligieron un atributo de calidad

Redacten el escenario con sus partes completas:

| Parte | Descripción del equipo |
|---|---|
| Fuente del estímulo | **F-02** Cliente Autenticado|
| Estímulo | Solicitar consultar la cartelera y completar la selección y confirmación de asientos|
| Artefacto | Interfaz web de cliente y Módulo de Gestión de Reservas |
| Entorno |Hora pico de preventa, latencia de 3 s en la red local al renderizar el mapa de la sala. |
| Respuesta | El sistema bloquea de forma temporal por **5 minutos** los asientos seleccionados para evitar que otros usuarios los escojan mientras se confirma la reserva (liberándolos automáticamente si expira el tiempo sin confirmación), permitiendo finalizar el flujo sin fricciones |
| Medida de respuesta | Probabilidad p >= 0.95 de que los usuarios completen la reserva =< 4 clics y =< 2 minutos, con probabilidad p = 0 para reservas duplicadas|

### 2.2 Si eligieron un requerimiento funcional o una restricción
Se selecciono un atributo de calidad
### 2.3 ¿Por qué se toma este driver ahora?

Al momento de realizar una priorización entre QA-01(Usabilidad - Eficiencia en la reservas) y  QA-02 (Seguridad - Protección de Datos) ambos empataron en el nivel máximo de prioridad (**Crítica**). Aunque anteriormente al realizar una desempate se planteó abordar el QA-02, ene sta primera iteración se ajusta el orden para priorizar el **QA-01**, ya que es la base del flujo del negocio, si falla el usuario solo puede ver la cartelera sin realizar un reserva, además de que esta directamente relacionado con de las restricciones establecidad, **R-02** y **R-03**.

## 3. Elemento que se va a descomponer

## 3. Elemento que se va a descomponer

- **Elemento elegido:** **Módulo de Gestión de Reservas**
- **Responsabilidad actual / situación inicial:** Actualmente forma parte de un bloque monolítico estructurado en 4 capas principales (**presentación, aplicación, dominio y persistencia**), donde la recepción de solicitudes de reservas, la validación de disponibilidad, las reglas de negocio y las sentencias SQL hacia PostgreSQL aún requieren una descomposición interna fina para coordinar bloqueos temporales y estados sin acoplamiento. El registro e inicio de sesión de usuarios queda fuera de este elemento, recibiendo únicamente la identidad ya verificada como precondición.
- **Motivo para seleccionarlo en esta iteración:** Resolver el riesgo alto de reservas duplicadas en hora pico y la incertidumbre técnica de cómo perfeccionar y coordinar los bloqueos temporales de **5 minutos** en Node.js y PostgreSQL sin degradar el tiempo de respuesta (QA-01, CU-01), asegurando además cohesión alta, bajo acoplamiento y el cumplimiento estricto de R-02 y R-03.
- **Drivers asociados a este elemento:**
    - QA-01 · Usabilidad (Eficiencia en la reserva): Driver rector que exige bloqueo temporal de **5 minutos**, flujo completo en =< 4 clics y  =< 2 minutos, y probabilidad p = 0 de reservas duplicadas.
    - CU-01 · Reservar boletos de cine: Caso de uso primario que define el flujo de selección de asientos, validación de disponibilidad, confirmación y notificación ante colisiones simultáneas.
    - R-01 · Restricción técnica/negocio: Operación íntegra en entorno local con Node.js, PostgreSQL, HTML y CSS sin servicios en la nube.
    - R-02 · Regla de negocio: Exigencia de usuario autenticado (usuarioId verificado en la frontera de entrada) previo a cualquier operación de reserva.
    - R-03 · Condición de negocio: Prohibición de cancelar o anular una reserva una vez que esta ha sido confirmada por el usuario.

## 4. Concepto de diseño seleccionado

- **Patrón, táctica o principio que proponen:** Arquitectura en 4 Capas (presentation, application, domain, persistence) con Inyección de Dependencias, apoyada en transacciones de base de datos para el bloqueo temporal de 5 minutos y control de estados en la entidad Reserva. 
- **Cómo responde al driver:** 
    - **Evita reservas duplicadas (QA-01, CU-01):** Al crear una reserva (CreateReservaService), PostgresReservaRepository ejecuta una transacción SQL en PostgreSQL que verifica que los asientos no estén 'CONFIRMADA' ni 'BLOQUEADA' con expiraEn aún vigente antes de apartarlos por **5 minutos**. Si otro usuario los tomó segundos antes, la transacción se revierte y avisa al cliente al instante mediante errors.js (HTTP 409), garantizando $p = 0$ duplicados.
    - **Mantiene el flujo rápido y ordenado (QA-01, R-01):** Al separar las rutas HTTP (presentation) de la lógica y las consultas SQL, el backend local responde rápido y permite completar la reserva en =< 4 clics y =< 2 minutos.
   - **Asegura las reglas del negocio (R-02, R-03):** El modelo Reserva (domain) maneja únicamente los estados 'BLOQUEADA' y 'CONFIRMADA' junto con expiraEn. Mientras está 'BLOQUEADA', el usuario puede cancelarla anticipadamente (CancelReservaService) o dejar que expire a los 5 minutos; una vez confirmada (ConfirmReservaService → 'CONFIRMADA'), CancelReservaService bloquea cualquier intento de anulación (R-03), exigiendo siempre usuarioId autenticado (R-02).
- **Alternativa de diseño considerada:** Guardar el bloqueo temporal de 5 minutos únicamente en la memoria RAM de Node.js, por ejemplo, en un Map o temporizador en el servidor sin persistir estado: 'BLOQUEADA' ni expiraEn en PostgreSQL. Se descartó porque reiniciar el servidor local borraría los apartados activos y permitiría reservas duplicadas.
- **Compromiso o costo aceptado:** Se acepta tener más archivos y clases separadas que deben conectarse en app.js (mayor estructura inicial), además de hacer una escritura extra en PostgreSQL para registrar el estado 'BLOQUEADA' con su fecha expiraEn (Trade-off 2: QA-04 vs. QA-01), a cambio de lograr alta cohesión, bajo acoplamiento y evitar por completo las reservas duplicadas.

## 5. Diseño propuesto del módulo

Describan el módulo con suficiente detalle para que otro equipo pueda entender qué hace y cómo colabora. No basta con indicar su nombre o dibujar una caja.

- **Nombre del módulo:** Módulo de Gestión de Reservas
- **Responsabilidad principal (una frase):** Gestionar la creación con bloqueo temporal de 5 minutos, la confirmación definitiva, la cancelación controlada y la consulta de reservas de boletos para evitar asientos duplicados y cumplir las reglas de negocio del cine.
- **Qué no es responsabilidad del módulo:** 
- **Qué no es responsabilidad del módulo:**
  - **Registro e inicio de sesión de usuarios:** Gestionar el registro, autenticación, encriptación de contraseñas o validación de tokens JWT (RegisterUserService, LoginUserService, GetUsuarioService, AuthController y authMiddleware · QA-02).
  - **Gestión centralizada de errores:** Definir la jerarquía global de excepciones ni formatear las respuestas HTTP de error del sistema (errors.js y errorHandler.js son componentes transversales compartidos; este módulo únicamente lanza las excepciones correspondientes cuando detecta un conflicto o dato inválido).
  - **Gestión de películas y funciones:** Crear, actualizar o listar películas, salas y funciones (CreatePeliculaService, ListPeliculasService, CreateFuncionService, ListFuncionesService).
    **Esta no es una sección agregada aún, pero se espera en el futuro**
  - **Procesamiento de pagos externos:** Ejecutar cobros reales mediante pasarelas bancarias (fuera del alcance del entorno local R-01).
- **Información o decisiones internas que oculta:** 
    - Las consultas SQL parametrizadas, el manejo de conexiones y el mapeo de registros hacia PostgreSQL dentro de PostgresReservaRepository.js.
    - El algoritmo de verificación de disponibilidad en CreateReservaService.js (filtrado de reservas 'CONFIRMADA' o 'BLOQUEADA' con expiraEn > ahora, validación de capacidadTotal y cálculo de BLOQUEO_MINUTOS = 5).
    - Las reglas de transición entre estados ('BLOQUEADA' → 'CONFIRMADA' o cancelación anticipada) y la restricción de no cancelar reservas confirmadas (R-03).
- **Elementos internos que propone:** [submódulos, clases, adaptadores o componentes]

| Elemento interno | Responsabilidad | Colabora con / depende de |
|---|---|---|
| **reservaRoutes.js y ReservaController.js (src/presentation/)** | Exponer las rutas HTTP del módulo, recibir el usuarioId validado por authMiddleware (R-02) y devolver respuestas JSON o códigos de error (201, 200, 400, 404, 409) | CreateReservaService, ConfirmReservaService, CancelReservaService, ListMisReservasService, authMiddleware y errorHandler |
| **CreateReservaService.js (src/application/)** | Validar CreateReservaInput (usuarioId, funcionId, asientos), verificar que la función exista y la película no esté en 'PREVENTA', comprobar disponibilidad y crear la reserva en estado 'BLOQUEADA' por 5 minutos (expiraEn) | PostgresReservaRepository, repositorios de funciones y películas, reserva.js y errors.js |
| **ConfirmReservaService.js (src/application/)** | Verificar que la reserva exista, pertenezca al usuario, siga en estado 'BLOQUEADA' y no haya superado expiraEn, cambiándola a 'CONFIRMADA' | PostgresReservaRepository, reserva.js y errors.js |
| **CancelReservaService.js (src/application/)** | Permitir cancelar una reserva mientras esté en estado 'BLOQUEADA' (liberando los asientos) y rechazar con error cualquier intento de anular una reserva 'CONFIRMADA' (R-03) | PostgresReservaRepository, reserva.js y errors.js |
| **ListMisReservasService.js (src/application/)** | Consultar y devolver las reservas registradas para el usuarioId autenticado | PostgresReservaRepository y reserva.js |
| **reserva.js (src/domain/)** | Definir la estructura y tipos del modelo Reserva (id, usuarioId, funcionId, asientos, total, estado: 'BLOQUEADA' \| 'CONFIRMADA', expiraEn, createdAt) y CreateReservaInput | Sin dependencias externas (archivo puro de dominio) |
| **PostgresReservaRepository.js (src/persistence/)** | Ejecutar consultas SQL parametrizadas ($1, $2...) en PostgreSQL para crear, buscar, actualizar estado o eliminar reservas | Pool de conexiones pg y reserva.js |

### 5.1 Interfaz y colaboración

- **Operaciones o eventos que expone:** 
  - **CrearReserva (POST /api/reservas → ReservaController.create → CreateReservaService.execute):**
    - *Propósito:* Validar disponibilidad de asientos y crear una reserva en estado 'BLOQUEADA' con vigencia de 5 minutos (expiraEn).
    - *Datos principales:* Recibe { ...req.body, usuarioId: req.user.sub }; devuelve el objeto Reserva creado con HTTP 201.
  - **ConfirmarReserva (PATCH /api/reservas/:id/confirmar → ReservaController.confirm → ConfirmReservaService.execute):**
    - *Propósito:* Confirmar de forma definitiva una reserva 'BLOQUEADA' antes de que venzan los 5 minutos, pasándola a 'CONFIRMADA' (inmutable por R-03).
    - *Datos principales:* Recibe { reservaId: req.params.id, usuarioId: req.user.sub }; devuelve la Reserva actualizada con HTTP 200.
  - **CancelarReserva (DELETE /api/reservas/:id → ReservaController.cancel → CancelReservaService.execute):**
    - *Propósito:* Cancelar una reserva mientras siga en estado 'BLOQUEADA' para liberar los asientos, o rechazar la operación si ya está 'CONFIRMADA' (R-03).
    - *Datos principales:* Recibe { reservaId: req.params.id, usuarioId: req.user.sub }; devuelve el resultado de cancelación con HTTP 200 o delega el error vía next(error).
  - **ListarMisReservas (GET /api/reservas/mias → ReservaController.listMias → ListMisReservasService.execute):**
    - *Propósito:* Consultar el historial de reservas del cliente autenticado.
    - *Datos principales:* Recibe req.user.sub; devuelve la lista de reservas con HTTP 200.
- **Datos de entrada y salida:**
    - *Entradas:* Estructura CreateReservaInput ({ usuarioId: unknown, funcionId: unknown, asientos: unknown }), donde usuarioId proviene de la sesión autenticada (req.user.sub · R-02) y los campos son validados y normalizados en CreateReservaService (string y string[]), además del identificador de ruta reservaId: string (req.params.id) para confirmar o cancelar. No se procesan datos personales sensibles dentro del módulo.
    - *Salidas:* Modelo Reserva definido en src/domain/reserva.js ({ id: string, usuarioId: string, funcionId: string, asientos: string[], capacidadTotal: number, estado: 'BLOQUEADA' | 'CONFIRMADA', expiraEn: Date, createdAt: Date }) en formato JSON (HTTP 201 o 200), o excepciones controladas desde errors.js (ValidationError 400, NotFoundError 404, ConflictError 409) enviadas mediante next(error) hacia errorHandler.
- **Dependencias permitidas:** 
- app.js → instancia PostgresReservaRepository (junto con los repositorios de funciones y películas), los inyecta en los cuatro servicios de aplicación y los pasa por constructor a ReservaController.
- src/presentation/ (reservaRoutes.js, ReservaController.js) → depende únicamente de los cuatro servicios inyectados (createReservaService, confirmReservaService, cancelReservaService, listMisReservasService) y de los componentes transversales authMiddleware.js (R-02) y errorHandler.js.
- src/application/ → depende de reserva.js (domain), del módulo transversal errors.js y de los repositorios inyectados.
- src/persistence/ (PostgresReservaRepository.js) → depende de reserva.js (domain) y del cliente de conexión pg.
- **Dependencias que deben evitarse:**
- ReservaController.js y reservaRoutes.js **no deben** importar PostgresReservaRepository.js ni pg (protege la separación entre HTTP y SQL).
- src/domain/reserva.js **no debe** importar express, pg ni archivos de application o persistence (mantiene el dominio puro y sin ciclos).
- Los servicios del módulo **no deben** importar AuthController ni servicios de usuarios o películas directamente; la identidad entra vía req.user.sub desde authMiddleware y los datos externos se consultan mediante repositorios inyectados.
- **Flujo principal de colaboración:**
1. El cliente autenticado selecciona una función y sus asientos en la interfaz web y envía POST /api/reservas con { funcionId, asientos }.
2. authMiddleware verifica el token de sesión (R-02), carga req.user.sub y pasa el control a ReservaController.create.
3. ReservaController.create llama a createReservaService.execute({ ...req.body, usuarioId: req.user.sub }).
4. CreateReservaService valida los datos, comprueba que la función exista y que la película no esté en 'PREVENTA', y revisa las reservas activas (estado === 'CONFIRMADA' o estado === 'BLOQUEADA' con expiraEn > ahora).
5. Si algún asiento está ocupado o supera capacidadTotal, CreateReservaService lanza ConflictError, ReservaController.create lo captura y ejecuta next(error) para que errorHandler responda HTTP 409.
6. Si los asientos están libres, CreateReservaService calcula total y expiraEn (+5 minutos) y llama a PostgresReservaRepository.create(...); luego ReservaController.create devuelve HTTP 201 con la reserva 'BLOQUEADA'.
7. Antes de que se cumplan los 5 minutos, el cliente confir

### 5.2 Representación opcional

[Inserten un diagrama o describan el esquema. Indiquen qué significa cada flecha: por ejemplo, “A → B = A depende de B”.]

## 6. Verificación del driver y refinamiento

- **¿Cómo comprobarían que el diseño responde al driver?** 
1. **Pruebas funcionales y de concurrencia (QA-01, CU-01):** Ejecutar pruebas automatizadas sobre CreateReservaService, ConfirmReservaService, CancelReservaService y PostgresReservaRepository enviando solicitudes simultáneas sobre los mismos asientos en PostgreSQL local, y validando qué ocurre cuando vence el plazo de 5 minutos (expiraEn).
2. **Pruebas de reglas de negocio (R-02, R-03):** Verificar mediante peticiones HTTP hacia reservaRoutes.js que toda operación sin sesión válida (req.user.sub) sea rechazada con HTTP 401, que CancelReservaService permita anular reservas 'BLOQUEADA' y bloquee con ConflictError (409) cualquier intento de cancelar una 'CONFIRMADA'.
3. **Revisión estática de dependencias:** Ejecutar npm run architecture:check (dependency-cruiser) y revisar el grafo generado (docs/dependency-graph-graphviz.svg) para confirmar el respeto estricto entre las capas presentation, application, domain y persistence.
4. **Prueba de recorrido de usuario en interfaz local (QA-01, R-01):** Medir el flujo completo desde la selección de función y asientos hasta la confirmación en el navegador local para comprobar los clics y el tiempo total.
- **Medida o evidencia esperada:** 
- Probabilidad$p = 0 de reservas duplicadas bajo solicitudes concurrentes sobre un mismo asiento (QA-01).
- Flujo de reserva completado con probabilidad $p >= 0.95 en =< 4 clics y <= 2 minutos en el entorno local (QA-01).
- Liberación automática de asientos bloqueados una vez que expiraEn supera los **5 minutos** (BLOQUEO_MINUTOS = 5) sin haberse confirmado.
- 0 violaciones de reglas arquitectónicas ni dependencias circulares reportadas por dependency-cruiser.
- **Restricciones convertidas en reglas para el módulo:** 
- **Regla 1 (R-01):** Toda la ejecución, el cálculo de expiración de 5 minutos y la persistencia operan exclusivamente en el entorno local con Node.js y PostgreSQL, sin servicios externos en la nube.
- **Regla 2 (R-02):** Ningún método de ReservaController (create, confirm, cancel, listMias) puede ejecutarse sin un identificador de usuario autenticado (req.user.sub) entregado por authMiddleware.
- **Regla 3 (R-03):** Una reserva en estado 'CONFIRMADA' es definitiva e inmutable; CancelReservaService solo puede anular reservas en estado 'BLOQUEADA'.
- **Regla 4 (Fronteras de capa):** ReservaController.js y reservaRoutes.js tienen prohibido importar PostgresReservaRepository.js o pg; src/domain/reserva.js debe mantenerse 100 % puro sin dependencias de frameworks ni base de datos.
- **Riesgos o preguntas que quedan abiertos:** 
- **Condición de carrera entre lectura y escritura en picos extremos:** Como CreateReservaService consulta this.reservas.findAll() antes de llamar a this.reservas.create(), queda abierto verificar si se requiere reforzar el bloqueo atómico directamente en PostgresReservaRepository (mediante transacciones o restricción en SQL) ante ráfagas de milisegundos.
- **Trade-off Disponibilidad (QA-04) vs. Rendimiento (QA-01):** Definir el comportamiento esperado si PostgreSQL sufre una caída o saturación del pool de conexiones mientras existen reservas 'BLOQUEADA' activas.
- **¿Qué elemento requiere otra iteración y por qué?:** 
- **Iteración 2 — Módulo de Autenticación y Control de Acceso (QA-02, QA-03, R-02):** Descomponer AuthController, authMiddleware, RegisterUserService, LoginUserService, GetUsuarioService y PostgresUsuarioRepository, ya que empató en prioridad **Crítica** con QA-01 y garantiza la seguridad de contraseñas, tokens JWT y consultas SQL parametrizadas que protegen la entrada del módulo de reservas.
- **Iteración 3 — Módulo de Gestión de Cartelera y Funciones (CU-02, CU-03, QA-05):** Descomponer los servicios de películas y funciones (CreatePeliculaService, ListPeliculasService, CreateFuncionService, ListFuncionesService) de los cuales depende la disponibilidad de salas.

## 7. Resumen de la iteración
En esta primera iteración del método ADD para **CineStar** se priorizó el escenario **QA-01 (Usabilidad — Eficiencia en la reserva)** con nivel **Crítico**, articulado con el caso de uso **CU-01** y las restricciones **R-01**, **R-02** y **R-03**. Para responder a este driver, se seleccionó el **Módulo de Gestión de Reservas** y se estructuró bajo una **arquitectura en cuatro capas estrictas (presentation, application, domain, persistence) con inyección de dependencias**, apoyada en un bloqueo temporal de **5 minutos** (expiraEn) y control de estados ('BLOQUEADA' | 'CONFIRMADA'). Dentro del módulo, ReservaController expone las rutas protegidas por sesión (req.user.sub), mientras CreateReservaService, ConfirmReservaService, CancelReservaService y ListMisReservasService ejecutan las reglas de negocio sobre el modelo puro reserva.js y persisten los registros mediante PostgresReservaRepository en PostgreSQL local. Finalmente, el diseño se verifica mediante pruebas de concurrencia y expiración de bloqueos (p = 0 duplicados y flujo en <= 4 clics y <= 2 minutos), pruebas HTTP de autenticación e inmutabilidad y el análisis estático con dependency-cruiser.

## 8. Trazabilidad

| Driver (ID) | Decisión de diseño | Módulo / interfaz afectada | ADR que la registra | Evidencia de verificación |
|---|---|---|---|---|
| R-01 · Entorno local Node.js + PostgreSQL | Organización interna en 4 capas estrictas (presentation, application, domain, persistence) ensambladas mediante inyección de dependencias en app.js | Estructura interna del Módulo de Gestión de Reservas (ReservaController, servicios, reserva.js, PostgresReservaRepository) | ADR-001 | Ejecución sin errores de npm run architecture:check (0 violaciones en dependency-cruiser) |
| QA-01 · Usabilidad (Eficiencia en la reserva) / CU-01 / R-03 / QA-04 | Bloqueo temporal de 5 minutos (BLOQUEO_MINUTOS = 5, estado: 'BLOQUEADA', expiraEn), cancelación permitida solo mientras esté bloqueada y transición inmutable a 'CONFIRMADA' en PostgreSQL | CreateReservaService, ConfirmReservaService, CancelReservaService, reserva.js y PostgresReservaRepository | ADR-002 | Pruebas de concurrencia y vencimiento de 5 min ($p = 0$ duplicados, flujo en $\le 4$ clics y $\le 2$ min) y rechazo HTTP 409 al intentar cancelar reservas confirmadas |
| R-02 · Inicio de sesión obligatorio / QA-02 / QA-03 | Validación previa de sesión mediante authMiddleware (req.user.sub), delegación centralizada de errores (errors.js / errorHandler.js) y consult  as SQL parametrizadas | reservaRoutes.js, ReservaController (create, confirm, cancel, listMias) y PostgresReservaRepository | ADR-003 | Pruebas de rechazo HTTP 401 sin sesión válida e inspección estática de consultas parametrizadas ($1, $2...) |

