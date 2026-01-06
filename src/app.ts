import express, { Application } from "express";
import routes from "./presentation/routes";

const app: Application = express();

app.use(express());

app.get("/", (_req, res) => {
  res.send("Running...");
});

app.use("/api", routes);

app.use("/health", (req, res) => {
  res.json({ status: "ok" });
});




export default app;