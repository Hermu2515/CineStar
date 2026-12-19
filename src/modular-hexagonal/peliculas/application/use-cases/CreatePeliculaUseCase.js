import { ESTADOS_VALIDOS, buildPelicula } from "../../domain/pelicula.js";
import { ValidationError } from "../../../shared/application/error/errors.js";

/**
 * @typedef {import('../../domain/pelicula.js').Pelicula} Pelicula
 * @typedef {import('../../domain/pelicula.js').PeliculaDetails} PeliculaDetails
 * @typedef {import('../ports/in/CreatePeliculaPort.js').CreatePeliculaInput} CreatePeliculaInput
 * @typedef {import('../ports/out/PeliculaRepositoryPort.js').PeliculaRepositoryPort} PeliculaRepositoryPort
 * @typedef {import('../../../shared/application/ports/out/IdGeneratorPort.js').IdGeneratorPort} IdGeneratorPort
 */

export class CreatePeliculaUseCase {
  /**
   * @param {PeliculaRepositoryPort} peliculasRepository
   * @param {IdGeneratorPort} idGenerator
   */
  constructor(peliculasRepository, idGenerator) {
    this.peliculas = peliculasRepository;
    this.ids = idGenerator;
  }

  /**
   * @param {CreatePeliculaInput} input
   * @returns {Promise<Pelicula>}
   */
  async execute(input) {
    const details = this.validateInput(input);
    const pelicula = buildPelicula(this.ids.next(), details);
    return this.peliculas.create(pelicula);
  }

  /**
   * @param {CreatePeliculaInput} input
   * @returns {PeliculaDetails}
   */
  validateInput(input) {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      throw new ValidationError("El cuerpo debe ser un objeto JSON.");
    }
    const allowedFields = new Set([
      "titulo",
      "sinopsis",
      "duracionMinutos",
      "clasificacion",
      "genero",
      "estado",
      "posterUrl",
    ]);

    const unexpectedField = Object.keys(input).find(
      (field) => !allowedFields.has(field),
    );
    if (unexpectedField) {
      throw new ValidationError(
        `El campo ${unexpectedField} no está permitido.`,
      );
    }

    return {
      titulo: this.requiredText(input.titulo, "titulo", 160),
      sinopsis: this.requiredText(input.sinopsis, "sinopsis", 1000),
      duracionMinutos: this.validDuration(input.duracionMinutos),
      clasificacion: this.requiredText(
        input.clasificacion,
        "clasificacion",
        20,
      ),
      genero: this.requiredText(input.genero, "genero", 60),
      estado: this.validEstado(input.estado),
      posterUrl: this.validPosterUrl(input.posterUrl),
    };
  }

  requiredText(value, field, maxLength) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new ValidationError(`${field} es obligatorio y debe ser texto.`);
    }
    const normalized = value.trim();
    if (normalized.length > maxLength) {
      throw new ValidationError(
        `${field} no puede superar ${maxLength} caracteres.`,
      );
    }
    return normalized;
  }

  validDuration(value) {
    if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) {
      throw new ValidationError(
        "duracionMinutos debe ser un número entero mayor a 0.",
      );
    }
    return value;
  }

  validEstado(value) {
    if (typeof value !== "string" || !ESTADOS_VALIDOS.includes(value)) {
      throw new ValidationError(
        "Estado debe ser ESTRENO, PRE_ESTRENO o PRE_VENTA.",
      );
    }
    return /** @type {PeliculaDetails['estado']} */ (value);
  }

  validPosterUrl(value) {
    if (value === undefined || value === null || value === "") {
      return null;
    }
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new ValidationError("posterUrl debe ser una URL válida en texto.");
    }
    return value.trim();
  }
}
