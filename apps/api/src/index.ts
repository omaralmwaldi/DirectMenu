import "dotenv/config";
import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

// Allow the dashboard origin to call the auth API with credentials (cookies).
app.use(
  cors({
    origin: process.env.DASHBOARD_URL ?? "http://localhost:3000",
    credentials: true,
  }),
);

// Better Auth handler. MUST be mounted before express.json() — Better Auth
// reads the raw request body itself.
app.all("/api/auth/*", toNodeHandler(auth));

app.use(express.json());

// Additional routes (healthcheck, etc.) added in later ticket steps.

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`);
});
