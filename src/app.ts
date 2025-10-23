import "reflect-metadata";
import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import "express-async-errors";
import apiRoutes from "./routes";
import swaggerUi from "swagger-ui-express";
import apiSpec from "./swagger";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

const app: Application = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

const apiPrefix = process.env.API_PREFIX || "/api";
app.use(apiPrefix, apiRoutes);

app.use(`${apiPrefix}/docs`, swaggerUi.serve, swaggerUi.setup(apiSpec));

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
