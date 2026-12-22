import express from 'express'
import { errorHandler } from '../adapters/in/http/errorHandler'

/**
 * @param {{rutas: import('express').Router[]}} sistema
 */

export function crearHttpApp({rutas}){
    const app = express();
    app.use(express.json())
    app.get('/health', (_req, res) => res.status(200).json({status: 'ok'}));

    for(const router of rutas){
        app.use('/api', router)
    }
    app.use(errorHandler)
    return app;
}