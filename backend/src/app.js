import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import apiRoutes from "./routes/index.js";
import { errorMiddleware, notFound } from "./middleware/errorMiddleware.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({
    origin: env.clientOrigin.split(",").map((origin) => origin.trim()),
    credentials: false,
  }));
  app.use(express.json({ limit: "1mb" }));

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many sign-in attempts. Try again later." },
  });
  app.use("/api/auth/login", loginLimiter);
  app.use("/api", apiRoutes);
  app.use(notFound);
  app.use(errorMiddleware);
  return app;
}

export default createApp;
