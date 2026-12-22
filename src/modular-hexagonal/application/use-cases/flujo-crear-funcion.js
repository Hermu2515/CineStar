//Módulos de peliculas, funciones y notificaciones
import { NotFoundError } from "../../shared/application/error/error";

export function flujoCrearFuncion({obtenerPelicula, crearFuncion, registrarNotificacion}){
    return async (solicitud) =>{
        if(solicitud?.peliculaId && typeof solicitud.peliculaId === 'string'){
            const pelicula = await obtenerPelicula(solicitud.peliculaId.trim());
            if(!pelicula){
                throw new NotFoundError('La pelicula especificada no existe.')
            }
        }

        const funcion = await crearFuncion(solicitud);
        try{
            await registrarNotificacion({
                tipo:'FUNCION_CREADA',
                estado: 'OK',
                mensaje: `Función creada en salada "${funcion.sala}".`,
                entidadTipo: 'FUNCION',
                entidadId: funcion.id
            });
            return {...funcion, notificacion: 'registrada'};
        }catch{
            //La función ya existe y se informa
            return {...funcion, notificacion: 'no_registrada'}
        }
    };
}