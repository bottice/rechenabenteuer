import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getFallbackRounds } from "../src/data/fallbackRounds.js";
import { listHistory } from "./historyStore.js";
import { validateRound } from "./validateRound.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUNDLED_BANK_FILE = path.join(root, "data/question-bank/rounds.json");
const BANK_DIR = process.env.VERCEL
  ? path.join("/tmp", "rechenabenteuer-question-bank")
  : path.join(root, "data/question-bank");
const BANK_FILE = path.join(BANK_DIR, "rounds.json");
let writeQueue = Promise.resolve();

function roundId(round) {
  const content = JSON.stringify({ title: round.title, boards: round.boards, tasks: round.tasks });
  return crypto.createHash("sha256").update(content).digest("hex").slice(0, 18);
}

async function readBank() {
  try {
    return filterUnavailableVercelImages(JSON.parse(await fs.readFile(BANK_FILE, "utf8")));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    if (process.env.VERCEL) {
      return filterUnavailableVercelImages(JSON.parse(await fs.readFile(BUNDLED_BANK_FILE, "utf8")));
    }
    return { schemaVersion: 1, rounds: [] };
  }
}

function filterUnavailableVercelImages(document) {
  if (!process.env.VERCEL) return document;
  return {
    ...document,
    rounds: document.rounds.filter((round) => !round.sceneImage?.startsWith("/generated/")),
  };
}

async function writeBank(document) {
  await fs.mkdir(BANK_DIR, { recursive: true });
  const temporary = `${BANK_FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(document, null, 2)}\n`, "utf8");
  await fs.rename(temporary, BANK_FILE);
}

function normalizeRound(round, source) {
  const validated = validateRound(structuredClone(round));
  return {
    ...validated,
    bankId: roundId(validated),
    source: source || validated.source || "curated",
  };
}

async function addMany(rounds) {
  const document = await readBank();
  const known = new Map(document.rounds.map((round, index) => [round.bankId, index]));
  let changed = false;
  for (const candidate of rounds) {
    const round = normalizeRound(candidate.round, candidate.source);
    const existingIndex = known.get(round.bankId);
    if (existingIndex !== undefined) {
      if (candidate.source === "curated" && JSON.stringify(document.rounds[existingIndex]) !== JSON.stringify(round)) {
        document.rounds[existingIndex] = round;
        changed = true;
      }
      continue;
    }
    document.rounds.push(round);
    known.set(round.bankId, document.rounds.length - 1);
    changed = true;
  }
  if (changed) await writeBank(document);
  return document;
}

export async function ensureQuestionBankSeeded() {
  const history = await listHistory();
  const historicalRounds = history.scenes.flatMap((scene) => scene.rounds.map((round) => ({
    source: round.source || "history",
    round: {
      title: scene.title,
      sceneAlt: scene.sceneAlt,
      sceneImage: round.sceneImage || scene.images.at(-1)?.url,
      boards: round.boards,
      tasks: round.tasks,
    },
  })));
  await addMany([
    ...getFallbackRounds().map((round) => ({ round, source: "curated" })),
    ...historicalRounds,
  ]);
}

export async function listQuestionBank() {
  await writeQueue;
  const document = await readBank();
  return {
    schemaVersion: 1,
    rounds: document.rounds.map((round) => ({
      bankId: round.bankId,
      title: round.title,
      sceneAlt: round.sceneAlt,
      sceneImage: round.sceneImage,
      source: round.source,
      tasks: round.tasks,
    })),
  };
}

export async function getQuestionBankRound(bankId) {
  await writeQueue;
  const document = await readBank();
  return document.rounds.find((round) => round.bankId === bankId) || null;
}

export async function getRandomQuestionBankRound(excludeBankId) {
  await writeQueue;
  const document = await readBank();
  const available = document.rounds.filter((round) => round.bankId !== excludeBankId);
  const pool = available.length ? available : document.rounds;
  return pool[Math.floor(Math.random() * pool.length)] || null;
}

export function addQuestionBankRound(round, source = round.source) {
  const operation = writeQueue.then(() => addMany([{ round, source }]))
    .then((document) => document.rounds.find((item) => item.bankId === roundId(round)));
  writeQueue = operation.catch(() => {});
  return operation;
}
