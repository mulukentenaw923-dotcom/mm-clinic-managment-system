import { UniqueConstraintError, ValidationError } from "sequelize";
import { env } from "../config/env.js";

export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
}

export function errorMiddleware(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof UniqueConstraintError) {
    return res.status(409).json({ message: "A record with these details already exists." });
  }
  if (error instanceof ValidationError) {
    return res.status(400).json({
      message: "Validation failed.",
      errors: error.errors.map(({ path, message }) => ({ field: path, message })),
    });
  }

  const status = Number(error.status || error.statusCode || 500);
  const message = status >= 500 && env.nodeEnv === "production"
    ? "An unexpected server error occurred."
    : error.message || "An unexpected server error occurred.";
  if (status >= 500) console.error(error);
  return res.status(status).json({ message });
}
