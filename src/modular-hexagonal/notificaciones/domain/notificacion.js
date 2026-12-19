/**
 * @typedef {'OK' | 'ERROR'} EstadoNotificacion
 * @typedef {'RESERVA' | 'PELICULA' | 'FUNCION'} EntidadTipo
 * 
 * @typedef {Object} DatosNotificacion
 * @property {string} id
 * @property {string} tipo 
 * @property {EstadoNotificacion} estado
 * @property {string} mensaje
 * @property {EntidadTipo | null} [entidadTipo]
 * @property {string | null} [entidadId]
 * @property {string | null} [usuarioId]
 * @property {string | Date} [createdAt]
 * 
 * 
 * 
 * @typedef {Object} Notificacion
 * @property {string} id
 * @property {string} tipo
 * @property {EstadoNotificacion} estado
 * @property {string} mensaje
 * @property {EntidadTipo | null} entidadTipo
 * @property {string | null} entidadId
 * @property {string | null} usuarioId
 * @property {string} createdAt
 */

const ESTADOS_VALIDOS = ['OK', 'ERROR'];
const ENTIDADES_VALIDAS = ['RESERVA', 'PELICULA', 'FUNCION'];

/**
 * @param {DatosNotificacion} datos
 * @returns {Notificacion}
 */

export function crearNotificacion(datos){
    if(!datos?.id){
        throw new Error('El id de la notificación es obligatorio.');
    }
    if(!datos?.tipo){
        throw new Error('El tipo de la notificación es obligatorio.');
    }
    if(!ESTADOS_VALIDOS.includes(datos?.estado)){
        throw new Error('Estado inválido. Usa OK o ERROR.');
    }
    if(!datos?.mensaje){
        throw new Error('El mensaje de la notificación es obligatorio.');
    }
    if(datos.entidadTipo != null && !ENTIDADES_VALIDAS.includes(datos.entidadTipo)){
        throw new Error('entidadTipo inválido. Usa RESERVA, PELICULA o FUNCION.');
    }

    const fecha = datos.createdAt ? new Date(datos.createdAt): new Date();
    return Object.freeze({
        id: datos.id,
        tipo: datos.tipo,
        estado: datos.estado,
        mensaje: datos.mensaje,
        entidadTipo: datos.entidadTipo ?? null,
        entidadId: datos.entidadId ?? null,
        usuarioId: datos.usuarioId ?? null,
        createdAt: fecha.toISOString()
    })
}