/**
 * @typedef {import('../../../application/ports/in/RegisterUserPort').RegisterUserPort} RegisterUserPort
 * @typedef {import('../../../application/ports/in/LoginUserPort').LoginUserPort} LoginUserPort
 * @typedef {import('../../../application/ports/in/GetUsuariosPort').GetUsuariosPort} GetUsuariosPort
 */

export class AuthHttpController{
    /**
     * @param {RegisterUserPort} RegisterUserPort
     * @param {LoginUserPort} LoginUserPort
     * @param {GetUsuariosPort} GetUsuariosPort
     */

    constructor(RegisterUserPort, LoginUserPort, GetUsuariosPort){
        this.registerUserPort = RegisterUserPort,
        this.loginUserPort = LoginUserPort,
        this.getUsuariosPort = GetUsuariosPort
    }

    register = async(req, res, next) =>{
        try{
            const usuario = await this.registerUserPort.execute(req.body);
            return res.status(201).json(usuario);
        }catch(error){
            return next(error)
        }
    }

    login = async(req, res, next)=>{
        try{
            const usuario = await this.registerUserPort.execute(req.body);
            return res.status(201).json(usuario)
        }catch(error){
            return next(error)
        }
    }

    getAll = async(req, res, next)=>{
        try{
            const usuarios = await this.getUsuariosPort.execute()
           return res.status(201).json(usuarios);
        }catch(error){
            return next(error)
        }
    }
}