import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);

// Routes (healthcheck, auth) added in later ticket steps.

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`);
});
