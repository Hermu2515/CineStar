  import { buildReserva } from '../../domain/reserva.js';
  import { ConflictError, NotFoundError, ValidationError } from '../error/errors.js';
//Estas son las importaciones reales, que trae la función de crear la reserva del domain
//Y trae las distintas clases que representan a los errores que se dan aquí

  /**
   * @typedef {import('../../domain/reserva.js').Reserva} Reserva
   * @typedef {import('../ports/in/CreateReservaPort.js').CreateReservaInput} CreateReservaInput
   * @typedef {import('../ports/out/ReservaRepositoryPort.js').ReservaRepositoryPort} ReservaRepositoryPort
   * @typedef {import('../ports/out/FuncionRepositoryPort.js').FuncionRepositoryPort} FuncionRepositoryPort
   * @typedef {import('../ports/out/PeliculaRepositoryPort.js').PeliculaRepositoryPort} PeliculaRepositoryPort
   * @typedef {import('../ports/out/IdGeneratorPort.js').IdGeneratorPort} IdGeneratorPort
   */
 /*
 Este molde solo le avisa a VS Code que moldes y contratos va usar este archivo, para dar autocompletado
 y avisar si te equivocas al escribir un método o propiedad

 Reserva sirve para poder escribir returns {Promise<Reserva>} encima el método execute()
 CreateResrvaInput, significa que los parametros que debe recibir execute son lso que estan ahí.
 ReservaRepositoryPort sirve para representar a this.reservas, para usar los metodos del repositorio
 Y lo mismo con los otros port
 Sirve par tipar this.ids, se usa en el build con this.ids.next() para crear el id único del caso de uso
 */
  export class CreateReservaUseCase {
    /**
     * @param {ReservaRepositoryPort} reservasRepository
     * @param {FuncionRepositoryPort} funcionesRepository
     * @param {PeliculaRepositoryPort} peliculasRepository
     * @param {IdGeneratorPort} idGenerator
     */
    constructor(reservasRepository, funcionesRepository, peliculasRepository, idGenerator) {
      this.reservas = reservasRepository;
      this.funciones = funcionesRepository;
      this.peliculas = peliculasRepository;
      this.ids = idGenerator;
    }
    /*Aqui se creo la clase que va a representar al caso de uso, en donde tiene sus distintos
    atributos que representa cada uno a los repostorios que necesita para usar sus métodos
    y que tiene que seguir el contrato propuesto por en los puertos de la salida 
    
    
    Pero en si no instancia los repositorios desde adentro, se los pasan de afuera
    */
    /**
     * @param {CreateReservaInput} input
     * @returns {Promise<Reserva>}
     */

    //La clase tiene un método asincrono que crea la reserva, necesita que el input cumpla con el contrato
    //de CreateReservaInput y necesita que se retorne reserva como promesa
    async execute(input) {
      if (typeof input !== 'object' || input === null || Array.isArray(input)) {
        throw new ValidationError('El cuerpo debe ser un objeto JSON.');
      }
      //hace las validaciones en done verifica que el input sea un objeto json válidp, no sea nulo y 
      // no sea array
      const allowedFields = new Set(['usuarioId', 'funcionId', 'asientos']);
      //Define el nombre de los datos permitidios
      const unexpectedField = Object.keys(input).find((field) => !allowedFields.has(field));
      if (unexpectedField) {
        throw new ValidationError(`El campo ${unexpectedField} no está permitido.`);
      }
      //Si unexpectedField no esta vacio entonces hay un campo incorrecto
      const usuarioId = this.requiredText(input.usuarioId, 'usuarioId');
      const funcionId = this.requiredText(input.funcionId, 'funcionId');
      const asientos = this.validAsientos(input.asientos);
      //Se normalizan el usuario id, la funcion id y los asientos con sus funciones de normalización
      const funcion = await this.funciones.findById(funcionId);
      if (!funcion) {
        throw new NotFoundError('La función especificada no existe.');
      }
      //Se verifica que la funcion exista por medio del repositorio de funcion

      const pelicula = await this.peliculas.findById(funcion.peliculaId);
      if (!pelicula || pelicula.estado === 'PREVENTA' || pelicula.estado === 'PRE_VENTA') {
        throw new ConflictError('La película no está habilitada para emisión de boletos.');
      }
      //Lo mismo con la pelicula y de paso de ve que su estado no sea PRE_VENT
      const todasReservas = await this.reservas.findAll();
      //Se ven todas las reservas que hay 
      const ahora = new Date();
      //Se crea un punto que servira como orietador de cuales reservas no estan disponibles
      const ocupadosSet = new Set(
        todasReservas
          .filter(
            (r) =>
              r.funcionId === funcionId &&
              (r.estado === 'CONFIRMADA' || (r.estado === 'BLOQUEADA' && new Date(r.expiraEn) > ahora))
          )
          .flatMap((r) => r.asientos)
      );
      //Se guarda una colección de datos lo cuales no pueden estar repetidos, en donde filtra
      //cada reserva, en donde su id de función debe ser al mismo que se hace aquí, y además
      //Si el estado esta confirmada o el estado esta bloqueado pero la fecha de expiracion de
      //esa reserva es mayor a ahora
      const conflictos = asientos.filter((asiento) => ocupadosSet.has(asiento));
      //Se guarda en conflictos la lista de mis asientso que estan en ocupados
      if (conflictos.length > 0) {
        throw new ConflictError(
          `Los siguientes asientos ya fueron reservados o bloqueados: ${conflictos.join(', ')}.`
        );
      }
      //Si hay aunque sea 1 asiento hay un error

      if (ocupadosSet.size + asientos.length > funcion.capacidadTotal) {
        throw new ConflictError('La cantidad de asientos supera la capacidad disponible de la sala.');
      }
      //Si la lista de mis asientos + la lista de ocupados es mayor a la capacidad total es error

      const total = Number((asientos.length * funcion.precioEntrada).toFixed(2));
      //Se calcula el precio a pagar
      const reserva = buildReserva(this.ids.next(), {
        usuarioId,
        funcionId,
        asientos,
        total,
      });
      //Aquí se va a crear el objeto reserva creando el id con el generador de id, y pasando los datos
      //de reservaDetails del domain
      return this.reservas.create(reserva);
      //Finalmente se llama el repositorio de reservas y se le pasa el método de crear
      //Aunque en este caso el repositorio estaría en el adaptador
    }

    //Estas funciones de abajo permiten verificar si los datos que se pasan  por input cumplen con las 
    // validaciones y además se los normalizar
    requiredText(value, field) {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new ValidationError(`${field} es obligatorio y debe ser texto.`);
      }
      return value.trim();
    }

    validAsientos(value) {
      if (!Array.isArray(value) || value.length === 0) {
        throw new ValidationError('asientos debe ser una lista con al menos un asiento.');
      }

      const normalizados = value.map((item) => {
        if (typeof item !== 'string' || item.trim().length === 0 || item.trim().length > 10) {
          throw new ValidationError('Cada asiento debe ser un código válido (ej. A1, B4).');
        }
        return item.trim().toUpperCase();
      });

      const unicos = [...new Set(normalizados)];
      if (unicos.length !== normalizados.length) {
        throw new ValidationError('No se permiten asientos duplicados en la misma solicitud.');
      }
      return unicos;
    }
  }