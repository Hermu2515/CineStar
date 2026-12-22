//flujo de peliculas y notificaciones mediantes las apis
export function flujoCrearPelicula({crearPelicula, registrarNotificacion}){
    return async (solicitud)=>{
        const pelicula = await crearPelicula(solicitud);
        try{
            await registrarNotificacion({
                tipo:'PELICULA_CREADA',
                estado: 'OK',
                mensaje: `Pelicula "${pelicula.titulo}" creada correctamente.`,
                entidadTipo: 'PELICULA',
                entidadId: pelicula.id
            });
            return {...pelicula, notificacion: 'registrada'}
        }catch{
            return {...pelicula, notificacion: 'no_registrada'}
        }
    }
}