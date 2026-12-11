import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import helmet from "helmet";

import path from "node:path";
import { env } from "./config/env.js";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error.middleware.js";
import { globalLimiter } from "./middleware/rate-limit.middleware.js";
import { requestId, logRequest } from "./middleware/logging.middleware.js";
import { healthRouter } from "./modules/health/health.routes.js";

export const app = express();

// Behind one reverse proxy (LiteSpeed on cPanel, Vercel's edge): use the
// client IP it appends to X-Forwarded-For, not a spoofable leftmost value.
app.set("trust proxy", 1);
app.disable("x-powered-by");

const allowedOrigins = env.FRONTEND_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  typeof helmet === "function" ? (helmet as any)() : (helmet as any).default(),
);
app.use(
  cors({
    origin: allowedOrigins.length > 1 ? allowedOrigins : allowedOrigins[0],
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(requestId);
app.use(logRequest);
app.use(globalLimiter);
app.use(
  "/assets",
  express.static(path.resolve(process.cwd(), env.UPLOAD_ROOT, "assets")),
);

app.use(healthRouter);

export function installFinalMiddleware() {
  app.use(notFoundHandler);
  app.use(errorHandler);
}
