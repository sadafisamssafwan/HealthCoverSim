import express from "express";
import cors from "cors";
import "./db.js";
import routes from "./routes.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "HealthCoverSim API" });
});

app.use("/api", routes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`HealthCoverSim API running at http://localhost:${PORT}`);
});