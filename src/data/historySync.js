const OUTBOX_KEY = "rechenabenteuer:history-outbox:v2";
const pendingWrites = new Set();

function readOutbox() {
  try {
    const value = JSON.parse(localStorage.getItem(OUTBOX_KEY));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeOutbox(items) {
  localStorage.setItem(OUTBOX_KEY, JSON.stringify(items));
}

function enqueue(payload) {
  const items = readOutbox();
  if (!items.some((item) => item.completionId === payload.completionId)) {
    writeOutbox([...items, payload]);
  }
}

function removeFromOutbox(completionId) {
  writeOutbox(readOutbox().filter((item) => item.completionId !== completionId));
}

async function sendToServer(payload) {
  const response = await fetch("/api/history/rounds", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => ({}));
    throw new Error(message.error || "Die Runde konnte nicht gespeichert werden.");
  }
  removeFromOutbox(payload.completionId);
  return response.json();
}

export function archiveRound(payload) {
  enqueue(payload);
  const operation = sendToServer(payload);
  pendingWrites.add(operation);
  operation.finally(() => pendingWrites.delete(operation)).catch(() => {});
  return operation;
}

export async function waitForHistoryWrites() {
  if (pendingWrites.size > 0) await Promise.allSettled([...pendingWrites]);
  const queued = readOutbox();
  if (queued.length > 0) await Promise.allSettled(queued.map(sendToServer));
}

export function clearPendingHistory() {
  localStorage.removeItem(OUTBOX_KEY);
}

function sceneIdFromTitle(title) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export function mergePendingHistory(history) {
  const next = structuredClone(history);
  for (const payload of readOutbox()) {
    const round = payload.round;
    const completedTasks = Array.isArray(payload.completedTasks) ? payload.completedTasks : [];
    const answers = Array.isArray(payload.answers) ? payload.answers : [];
    const isComplete = round?.tasks?.length === 5
      && completedTasks.length === 5
      && round.tasks.every((task, index) => (
        completedTasks.includes(index)
        && String(answers[index] ?? "").trim().toLowerCase() === task.answer
      ));
    if (!isComplete) continue;
    const sceneId = round.sceneId || sceneIdFromTitle(round.title);
    let scene = next.scenes.find((item) => item.id === sceneId);
    if (!scene) {
      scene = {
        id: sceneId,
        title: round.title,
        sceneAlt: round.sceneAlt,
        images: [{ id: `pending-${payload.completionId}`, url: round.sceneImage, alt: round.sceneAlt }],
        rounds: [],
      };
      next.scenes.unshift(scene);
    }
    const roundId = `completed-${payload.completionId}`;
    if (!scene.rounds.some((item) => item.id === roundId)) {
      scene.rounds.unshift({
        id: roundId,
        createdAt: payload.completedAt,
        source: "pending",
        sceneImage: round.sceneImage,
        boards: round.boards,
        tasks: round.tasks,
      });
    }
  }
  return next;
}
