import dotenv from "dotenv";

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error("JWT_SECRET must be set and contain at least 32 characters.");
}

<<<<<<< HEAD
const port = Number(process.env.PORT || 5001);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error("PORT must be an integer between 0 and 65535.");
}

=======
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set.");
}

export const env = {
<<<<<<< HEAD
  port,
=======
  port: Number(process.env.PORT || 5001),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  syncDatabase: process.env.DB_SYNC === "true",
  nodeEnv: process.env.NODE_ENV || "development",
};
