/**
 * @typedef {import('../../../application/ports/in/CreatePeliculaPort').CreatePeliculaPort} CreatePeliculaPort
 * @typedef {import('../../../application/ports/in/ListPeliculasPort').ListPeliculasPort} ListPeliculasPort
 */

export class PeliculaHttpController{
    /**
     * @param {CreatePeliculaPort} createPeliculaPort
     * @param {ListPeliculasPort} listaPeliculasPort
     */
    constructor(createPeliculaPort, listaPeliculasPort){
        this.createPeliculaPort = createPeliculaPort;
        this.listaPeliculasPort = listaPeliculasPort;
    }
    create = async(req, res, next) =>{
        try{
            const pelicula = await this.createPeliculaPort.execute(req.body);
            return res.status(201).json(pelicula);
        }catch(error){
            return next(error)
        }
    };

    list = async(req, res, next) =>{
        try{
            const peliculas = await this.listaPeliculasPort.execute({
                genero:
                    typeof req.query.genero === 'string' ? req.query.genero : undefined,
                estado:
                    typeof req.query.estado === 'string' ? req.query.estado : undefined
            });
            return res.status(200).json(peliculas)
        }catch(error){
            return next(error)
        }
    }

}