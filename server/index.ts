import cors from "cors";
import express from "express";
import { askAI } from "../src/providers";
import type { AIConfig, FeedbackEvent } from "../src/types";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const memoryDb: Record<string, FeedbackEvent[]> = {};

app.post("/api/feedback", async (req, res) => {
  const { projectId, event } = req.body as { projectId?: string; event?: FeedbackEvent };
  if (!projectId || !event) {
    res.status(400).json({ success: false, message: "projectId and event are required" });
    return;
  }
  memoryDb[projectId] = memoryDb[projectId] ?? [];
  memoryDb[projectId].push(event);
  res.json({ success: true, stored: memoryDb[projectId].length });
});

app.get("/api/feedback/:projectId", async (req, res) => {
  const items = memoryDb[req.params.projectId] ?? [];
  res.json({ success: true, items });
});

app.post("/api/ai", async (req, res) => {
  const { prompt, config } = req.body as { prompt?: string; config?: AIConfig };
  if (!prompt || !config) {
    res.status(400).json({ success: false, message: "prompt and config are required" });
    return;
  }
  try {
    const text = await askAI(config, prompt);
    res.json({ success: true, text });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "AI proxy failed",
    });
  }
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => {
  console.log(`[open-feedback-loop] server running on http://localhost:${port}`);
});
