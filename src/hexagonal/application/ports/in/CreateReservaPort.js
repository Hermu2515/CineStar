/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/*
Esto es un JSDoc el cual, el cual en este caso representa a un importa el cual
trae a ese objeto o definicion del objeto reserva que se establecio en el dominio
 */

/**
 * @typedef {Object} CreateReservaInput
 * @property {unknown} usuarioId
 * @property {unknown} funcionId
 * @property {unknown} asientos
 */

/*
Este objeto de CreateReservaInput, define los datos que debe recibir el caso de uso desde el exterior,
para crear una reserva, en donde se necesita el usuarioId, funciónId y los asientos.
Su tipo es unknown, ya que mi backend debe hacer las validaciones si los datos son correctos,
ya que uno no confia en lo que le mandan de afuera
*/

/**
 * @typedef {Object} CreateReservaPort
 * @property {(input: CreateReservaInput) => Promise<Reserva>} execute
 */

/*
Bueno esta sección define que todo objeto o clase que trabaje con este puerto, debe tener como
entrada lo que se definió anteriormente y el método de execute te va a prometer el objeto de Reserva
de regreso.
*/

export {}; //Esta sección permite que yo pueda hacer import desde otros archivos.S