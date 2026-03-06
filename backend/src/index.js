import express from "express";
import cors from "cors";
import morgan from "morgan";
import env from "./config/env.js";
import eventsRoutes from "./routes/events.routes.js";
import queriesRoutes from "./routes/queries.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend skeleton is running." });
});

app.use("/api/events", eventsRoutes);
app.use("/api", queriesRoutes);

app.use((err, _req, res, _next) => {
  // TODO: Expand centralized error handling for DB, validation, and query errors.
  console.error(err);
  res.status(500).json({ error: "Unexpected server error." });
});

app.listen(env.port, () => {
  console.log(`Backend listening on http://localhost:${env.port}`);
});
