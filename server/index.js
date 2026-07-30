import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { generateAiRound } from "./generateAiRound.js";
import { validateRound } from "./validateRound.js";
import { clearHistory, getRoundHistory, getSceneHistory, listHistory, saveRound } from "./historyStore.js";
import {
  addQuestionBankRound,
  ensureQuestionBankSeeded,
  getQuestionBankRound,
  getRandomQuestionBankRound,
  listQuestionBank,
} from "./questionBankStore.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = express();
const port = Number(process.env.PORT || 5173);
const host = process.env.HOST || "127.0.0.1";
const production = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "64kb" }));
app.use("/generated", express.static(path.join(root, "runtime/generated"), {
  maxAge: "30d",
  immutable: true,
}));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", ai: Boolean(process.env.OPENAI_API_KEY) });
});

await ensureQuestionBankSeeded();

app.get("/api/question-bank", async (_request, response) => {
  try {
    response.json(await listQuestionBank());
  } catch (error) {
    console.error("Question bank could not be read:", error.message);
    response.status(500).json({ error: "Die Aufgabenbank konnte nicht geladen werden." });
  }
});

app.get("/api/question-bank/random", async (request, response) => {
  try {
    const round = await getRandomQuestionBankRound(request.query.exclude);
    return round ? response.json(round) : response.status(404).json({ error: "Question bank is empty" });
  } catch (error) {
    console.error("Random question bank round could not be read:", error.message);
    return response.status(500).json({ error: "Keine Runde konnte ausgewählt werden." });
  }
});

app.get("/api/question-bank/:bankId", async (request, response) => {
  try {
    const round = await getQuestionBankRound(request.params.bankId);
    return round ? response.json(round) : response.status(404).json({ error: "Question bank round not found" });
  } catch (error) {
    console.error("Question bank round could not be read:", error.message);
    return response.status(500).json({ error: "Die Runde konnte nicht geladen werden." });
  }
});

app.get("/api/history", async (_request, response) => {
  try {
    response.json(await listHistory());
  } catch (error) {
    console.error("History could not be read:", error.message);
    response.status(500).json({ error: "Der Aufgabenverlauf konnte nicht geladen werden." });
  }
});

app.delete("/api/history", async (_request, response) => {
  try {
    const removed = await clearHistory();
    return response.json({ removed });
  } catch (error) {
    console.error("History could not be cleared:", error.message);
    return response.status(500).json({ error: "Der Verlauf konnte nicht gelöscht werden." });
  }
});

app.get("/api/history/:sceneId", async (request, response) => {
  try {
    const scene = await getSceneHistory(request.params.sceneId);
    return scene ? response.json(scene) : response.status(404).json({ error: "Scene not found" });
  } catch (error) {
    console.error("Scene history could not be read:", error.message);
    return response.status(500).json({ error: "Die Szene konnte nicht geladen werden." });
  }
});

app.get("/api/history/:sceneId/rounds/:roundId", async (request, response) => {
  try {
    const round = await getRoundHistory(request.params.sceneId, request.params.roundId);
    return round ? response.json(round) : response.status(404).json({ error: "Round not found" });
  } catch (error) {
    console.error("Round history could not be read:", error.message);
    return response.status(500).json({ error: "Die Runde konnte nicht geladen werden." });
  }
});

app.post("/api/history/rounds", async (request, response) => {
  try {
    const completionId = typeof request.body?.completionId === "string" ? request.body.completionId.slice(0, 100) : "";
    if (!completionId) return response.status(400).json({ error: "Completion id is required" });
    const round = validateRound(request.body?.round);
    const submittedAnswers = Array.isArray(request.body?.answers) ? request.body.answers : [];
    const completedTasks = Array.isArray(request.body?.completedTasks) ? request.body.completedTasks : [];
    const allTasksCompleted = round.tasks.length === 5
      && completedTasks.length === 5
      && round.tasks.every((task, index) => (
        completedTasks.includes(index)
        && String(submittedAnswers[index] ?? "").trim().toLowerCase() === task.answer
      ));
    if (!allTasksCompleted) {
      return response.status(400).json({ error: "Only a fully completed round can be saved" });
    }
    const document = await saveRound(round, { id: `completed-${completionId}`, source: round.source || "completed" });
    return response.status(201).json({ sceneId: document.scene.id, roundId: `completed-${completionId}` });
  } catch (error) {
    console.error("Completed round could not be saved:", error.message);
    return response.status(400).json({ error: "Die abgeschlossene Runde konnte nicht gespeichert werden." });
  }
});

app.post("/api/practice-round", async (request, response) => {
  const excludeTitles = Array.isArray(request.body?.excludeTitles)
    ? request.body.excludeTitles.slice(-6).filter((value) => typeof value === "string")
    : [];
  try {
    if (!process.env.OPENAI_API_KEY) {
      return response.status(503).json({ error: "OpenAI API key is not configured" });
    }
    const round = await generateAiRound(excludeTitles);
    const stored = await addQuestionBankRound(round, "ai");
    return response.json(stored);
  } catch (error) {
    console.error("AI round generation failed:", error.message);
    return response.status(502).json({ error: "Die AI-Aufgaben konnten nicht erzeugt werden." });
  }
});

if (production) {
  app.use(express.static(path.join(root, "dist")));
  app.use((_request, response) => response.sendFile(path.join(root, "dist/index.html")));
} else {
  const vite = await createViteServer({
    root,
    server: {
      middlewareMode: true,
      hmr: { host: "127.0.0.1", port: port + 10000 },
    },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, host, () => {
  console.log(`RechenAbenteuer läuft auf http://${host}:${port}`);
  console.log(process.env.OPENAI_API_KEY ? "AI-Modus aktiv" : "Lokaler Fallback-Modus aktiv");
});
