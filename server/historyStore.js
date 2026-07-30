import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HISTORY_DIR = process.env.VERCEL
  ? path.join("/tmp", "rechenabenteuer-history")
  : path.join(root, "data/history/scenes");
let writeQueue = Promise.resolve();

function sceneIdFromTitle(title) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48) || crypto.createHash("sha1").update(title).digest("hex").slice(0, 12);
}

function imageId(imageUrl) {
  return crypto.createHash("sha1").update(imageUrl).digest("hex").slice(0, 12);
}

function clone(value) {
  return structuredClone(value);
}

async function readJson(file) {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

async function writeJsonAtomic(file, value) {
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  await fs.rename(temporary, file);
}

function toStoredRound(round, source, createdAt, roundId) {
  return {
    id: roundId,
    createdAt,
    source,
    sceneImage: round.sceneImage,
    boards: clone(round.boards),
    tasks: clone(round.tasks),
  };
}

async function saveRoundNow(round, { source = round.source || "unknown", createdAt = new Date().toISOString(), id } = {}) {
  await fs.mkdir(HISTORY_DIR, { recursive: true });
  const sceneId = round.sceneId || sceneIdFromTitle(round.title);
  const file = path.join(HISTORY_DIR, `${sceneId}.json`);
  let document;
  try {
    document = await readJson(file);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    document = {
      schemaVersion: 1,
      scene: {
        id: sceneId,
        title: round.title,
        sceneAlt: round.sceneAlt,
        images: [],
      },
      rounds: [],
    };
  }

  const roundId = id || crypto.randomUUID();
  if (document.rounds.some((item) => item.id === roundId)) return document;
  if (!document.scene.images.some((image) => image.url === round.sceneImage)) {
    document.scene.images.push({
      id: imageId(round.sceneImage),
      url: round.sceneImage,
      alt: round.sceneAlt,
      createdAt,
    });
  }
  document.scene.title = round.title;
  document.scene.sceneAlt = round.sceneAlt;
  document.rounds.push(toStoredRound(round, source, createdAt, roundId));
  document.updatedAt = createdAt;
  await writeJsonAtomic(file, document);
  return document;
}

export function saveRound(round, options) {
  const operation = writeQueue.then(() => saveRoundNow(round, options));
  writeQueue = operation.catch(() => {});
  return operation;
}

async function clearHistoryNow() {
  await fs.mkdir(HISTORY_DIR, { recursive: true });
  const files = (await fs.readdir(HISTORY_DIR)).filter((name) => name.endsWith(".json"));
  await Promise.all(files.map((name) => fs.unlink(path.join(HISTORY_DIR, name))));
  return files.length;
}

export function clearHistory() {
  const operation = writeQueue.then(clearHistoryNow);
  writeQueue = operation.catch(() => {});
  return operation;
}

export async function listHistory() {
  await writeQueue;
  await fs.mkdir(HISTORY_DIR, { recursive: true });
  const files = (await fs.readdir(HISTORY_DIR))
    .filter((name) => name.endsWith(".json"))
    .sort();
  const scenes = await Promise.all(files.map((name) => readJson(path.join(HISTORY_DIR, name))));
  return {
    schemaVersion: 1,
    scenes: scenes
      .map((document) => ({
        ...document.scene,
        updatedAt: document.updatedAt,
        rounds: document.rounds.slice().reverse(),
      }))
      .sort((left, right) => String(right.updatedAt).localeCompare(String(left.updatedAt))),
  };
}

export async function getSceneHistory(sceneId) {
  await writeQueue;
  try {
    const document = await readJson(path.join(HISTORY_DIR, `${sceneId}.json`));
    return { ...document.scene, updatedAt: document.updatedAt, rounds: document.rounds.slice().reverse() };
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function getRoundHistory(sceneId, roundId) {
  const scene = await getSceneHistory(sceneId);
  if (!scene) return null;
  const round = scene.rounds.find((item) => item.id === roundId);
  return round ? { title: scene.title, sceneAlt: scene.sceneAlt, round } : null;
}
