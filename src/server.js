import { desk } from "./desk/index.js";
import express from "express";
import { handle } from "./policy.js";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/api", desk);
  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "queue-whisper" });
  });
  app.post("/messages", (req, res) => {
    const text = String(req.body?.text || "").trim();
    if (!text) {
      res.status(400).json({ error: "text is required" });
      return;
    }
    res.json(handle(text));
  });
  return app;
}

const port = Number(process.env.PORT || 8300);
if (process.argv[1] && process.argv[1].endsWith("server.js")) {
  createApp().listen(port, () => {
    console.log(`queue-whisper listening on ${port}`);
  });
}
