/**
 * @typedef {import('../../../domain/reserva.js').Reserva} Reserva
 */

/**
 * @typedef {Object} ReservaRepositoryPort
 * @property {(reserva: Reserva) => Promise<Reserva>} create
 * @property {() => Promise<Reserva[]>} findAll
 * @property {(id: string) => Promise<Reserva | null>} findById
 * @property {(usuarioId: string) => Promise<Reserva[]>} findByUsuarioId
 * @property {(id: string) => Promise<Reserva | null>} confirm
 * @property {(id: string) => Promise<boolean>} deleteById
 */

export {};

/*
El trabajo de esto es definir el contrato que debe cumplir cualquier repositorio,
basicamente define lo que debe contener un repositorio para una verserva.

En donde el objeto ReservaRepositoryPort que define el contrato dice:
Debe tener un método create que recibe como parametro el objeto reserva que cumpla con lo definido
en el domain y que va a prometer regresar el mismo objeto reserva.

Un método llamado findAll el cual va a regresa una lista de reservas
Un método llamado findbyId el cual necesita un id tripo string como parametro y regresa una reserva
o regresa null.
un método quue es igual que encontrar la reserva por su id, pero en este caso por el id del
usuario id, el cual regresa una array de todas las reservas del usuairo
Un método llamada confirm el cual tambien necesita un id y regresa una o null, pero en si el objetivo
es cambiar el estado a 'CONFIRMADA' aunque no se defina aquí
Y un método deletebyId que necesit ael id de la reversa y te regresa true o false.


"Gracias a este contrato, el Dominio y los Casos de Uso no dependen de ninguna base de datos en 
específico; si mañana se cambia PostgreSQL por otra tecnología, solo se crea un nuevo adaptador que 
cumpla estos métodos sin tocar la lógica del negocio."
*/