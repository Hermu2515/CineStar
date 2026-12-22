import 'dotenv/config'
import pg from 'pg';
import {componer} from './bootstrap/componer.js'
import {crearHttpApp} from './bootstrap/http-app.js'

const {Pool} = pg;
const port = Number(process.env.PORT ?? 3000)
const jwtSecret = process.env.JWT_SECRET
const useMemory = process.env.USER_MEMORY === 'true';
if(!useMemory && !process.env.DATABASE_URL){
    throw new Error('La variable de entorno DATABASE_URL es obligatoria.')
}

if (!jwtSecret) {
  throw new Error('La variable de entorno JWT_SECRET es obligatoria.');
}

const pool = useMemory ? null : new Pool({connectionString: process.env.DATABASE_URL})

const sistema = componer(pool, {useMemory, jwtSecret})
const app = crearHttpApp(sistema);

app.listen(port, ()=>{
    console.log(`Servidor CineStar ejecutándose en http://localhost:${port}`)
})