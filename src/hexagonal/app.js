import express from "express";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { buildPeliculasHexagonalModule } from "./hexagonal/bootstrap/peliculasBootstrap.js";
import { errorHandler } from "./presentation/errorHandler.js";

export function createApp(pool, _jwtSecret = process.env.JWT_SECRET) {
  const app = express();

  app.use(express.json());

  app.get("/health", (_request, response) =>
    response.status(200).json({ status: "ok" }),
  );

  app.get("/openapi.yaml", (_request, response, next) => {
    try {
      const document = readFileSync(
        resolve(process.cwd(), "docs", "openapi.yaml"),
        "utf8",
      );
      response.type("application/yaml").send(document);
    } catch (error) {
      next(error);
    }
  });

  // Módulo hexagonal ensamblado desde bootstrap (GET /api/peliculas)
  app.use("/api", buildPeliculasHexagonalModule(pool));

  // Mantiene tu manejador centralizado de errores del proyecto
  app.use(errorHandler);

  return app;
}