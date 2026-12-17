export const BLOQUEO_MINUTOS = 5;
//Esta constante representa a una regla de negocio pura, y no depende de express, potgreSQL, etc
//esa es la razón por la que vive en mi dominio, ya que si mañana se cambia algo esta seguira
//seguira viviendo en el dominio y mantendra la misma pelicula


/*Primero que todo que es JSDoc, es un estandar de comentarios especiales de JS, los cuales
permiten documenta codigo y declarar tipos de datos.

No es que afecten directamente a mi codigo pero es como un contrato para mi y quien lea el código
Ya que le dicen a mi VS code como que forma tiene una Reserva, permite tener autocompletado y aviso
de error antes de ejecutar la app*/

/**
 * ósea es como armar un lego que tiene dice cuales son las piezas y como armarlo, 
 * pero no afectan en el lego
 */



/**
 * @typedef {Object} ReservaDetails
 * @property {string} usuarioId
 * @property {string} funcionId
 * @property {string[]} asientos
 * @property {number} total
 */

//Al usar /** al inicio pero declarar que la documentacion no es normla sino una con tipo que debe leer
//y usar para autocompletado
/*
Explicación:
@typedef, significa definición de tipo y le avisa al editor que voy a declarar un molde reutilizable
Object, indica que el modelo es un objeto de JS
@property significa que el objeto debe tener un parametro, el cual es de tipo string,
La tercera propiedad delclara que el campo de asientos sera un array de strings
y el último un number

Este bloque representa los datos que deben llegar a mi dominio, por medio de ciertos casos de uso, 
no es que este bloque represente los datos que envia el usuario, sino que más bien representa los
datos que el backend consigue en base a lo que envia el usuario para poder enviar al dominio
*/

/**
 * @typedef {Object} Reserva
 * @property {string} id
 * @property {string} usuarioId
 * @property {string} funcionId
 * @property {string[]} asientos
 * @property {number} total
 * @property {'BLOQUEADA' | 'CONFIRMADA'} estado
 * @property {Date} expiraEn
 * @property {Date} createdAt
 */

/*
Esta sección representa el molde de una reserva, esta compuesta por tres id en string
la lista de asientos, el total que e sun number, estado que puede ser 'CONFIRMADA' o 'BLOQUEADA'
y dos datos de date que representa la fecha en que va expirar y la hora en la que se creo
*/

export class InvalidReservaDomainError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = 'InvalidReservaDomainError';
  }
}

/*
a  ver pero entonces ese bloque crea una clase que hereda de error, en donde con JSDoc documentamos que 
hay que pasar un parametro mensaje de tipo string y que va a llamar al cosntructor de su padre para que 
este con super le pase mensaje y finalmente guarda el nombre del error en un atributo this.name

Este error sirve para señalar que se rompió una regla de negocio propia de una Reseva, como crear una 
Reserva sin asientos o un total inválido. Esta vive en el dominio, porque es una regla del negocio,
no de internet. Además la función buildReserva, que también esta en este archivo es quien lanza el error cuando
algo no cumple la regla

El errorHandler lo atrapa y lo traduce en 400 bad request
*/
/**
 * @param {string} id
 * @param {ReservaDetails} details
 * @returns {Reserva}
 */

/*
Estas son las instrucciones que va encima de la función buildReseva, lo que me dice
es que necesita como parametros el id tipo string, y que el segundo parametro debe ser un objeto
que cumpla con la estructura ReservaDetails

retunrs es el objeto que promete devolver
*/
export function buildReserva(id, details) {
  if (!Array.isArray(details.asientos) || details.asientos.length === 0) {
    throw new InvalidReservaDomainError('La reserva debe incluir al menos un asiento.');
  }
  if (typeof details.total !== 'number' || details.total <= 0) {
    throw new InvalidReservaDomainError('El total de la reserva debe ser mayor a 0.');
  }

  const createdAt = new Date();
  const expiraEn = new Date(createdAt.getTime() + BLOQUEO_MINUTOS * 60 * 1000);

  return {
    id,
    usuarioId: details.usuarioId,
    funcionId: details.funcionId,
    asientos: [...details.asientos],
    total: details.total,
    estado: 'BLOQUEADA',
    expiraEn,
    createdAt,
  };
  //el ... sirve para aislar la reseva de cambios externos
}

/*Esta función fabrica la entidad de reserva, su trabajo es tomar los dato crudos, hacer verificaciones
y regresar el objeto reserva.

hace sus verificaciones y si esta mal llama a la funcion de error que representa a los errores del dominio
después crea los atributos de la hora en que se crea y la hora que se expirara y finalmente
regresa el ojeto.


Como funciona con respecto al caso de uso, CreateReservaUseCase hace el trabajo de coordinación con 
el exterior, busca la función, verficia que los asientos no esten ocupados en la DB y calcula el total
y genera el id. Después se le pasan los datos a build reserva, que valida las reglas propias de una reserva
y agrega el estado y cratedAt y expiraEn. Finalmente, devuelve el objeto reserva al caso de uso y
el caso de uso llama al repositorio
*/