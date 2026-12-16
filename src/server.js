import 'dotenv/config';
import pg from 'pg';
import { createApp } from './app.js';

const { Pool } = pg;

const port = Number(process.env.PORT ?? 3000);
const useMemory = process.env.USE_MEMORY === 'true';
const jwtSecret = process.env.JWT_SECRET ?? (useMemory ? 'cinestar-memory-secret' : undefined);

if (!useMemory && !process.env.DATABASE_URL) {
  throw new Error('La variable de entorno DATABASE_URL es obligatoria.');
}

if (!jwtSecret) {
  throw new Error('La variable de entorno JWT_SECRET es obligatoria.');
}

const pool = useMemory
  ? null
  : new Pool({
      connectionString: process.env.DATABASE_URL,
    });

const app = createApp(pool, jwtSecret);

app.listen(port, () => {
  const modo = useMemory ? 'IN-MEMORY' : 'POSTGRESQL';
  console.log(`Servidor CineStar [${modo}] ejecutándose en http://localhost:${port}`);
});