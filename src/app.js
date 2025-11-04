import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { logger } from "./logger.js";
import healthRouter from "./routes/health.js";
import todosRouter from "./routes/todos.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));

app.use("/health", healthRouter);
app.use("/api/todos", todosRouter);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
