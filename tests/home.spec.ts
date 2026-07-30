import { expect, test } from "@playwright/test";
import { collectRuntimeErrors } from "./helpers";

async function getTierparkRound(request) {
  const response = await request.get("/api/question-bank");
  const bank = await response.json();
  return bank.rounds.find((round) => round.title === "Besuch im Tierpark");
}

test("practice starts with a random bank task one and has no runtime errors", async ({ page }) => {
  const errors = collectRuntimeErrors(page);
  await page.goto("/");

  await expect(page.getByText("Aufgabe 1 von 5", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: "Antwort prüfen" })).toBeDisabled();
  expect(errors).toEqual([]);
});

test("practice progress survives a visit to history", async ({ page, request }) => {
  const errors = collectRuntimeErrors(page);
  const round = await getTierparkRound(request);
  await page.goto(`/?bank=${round.bankId}`);

  await page.getByRole("textbox", { name: "Deine Antwort Uhr" }).fill("16");
  await page.getByRole("button", { name: "Antwort prüfen" }).click();
  await expect(page.getByText("Richtig! Sehr gut gerechnet.")).toBeVisible();
  await page.getByRole("button", { name: "Weiter" }).click();

  await expect(page.getByLabel("Platz für deine Rechnung")).toBeVisible();
  await expect(page.getByRole("textbox", { name: /Rechenfeld/ })).toHaveCount(0);
  await page.getByRole("textbox", { name: "Deine Antwort €" }).fill("18");
  await page.getByRole("link", { name: "Verlauf" }).click();
  await expect(page).toHaveURL("/history");
  await page.getByRole("link", { name: "RechenAbenteuer Startseite" }).click();

  await expect(page).toHaveURL("/");
  await expect(page.getByText("Aufgabe 2 von 5", { exact: false })).toBeVisible();
  await expect(page.getByRole("textbox", { name: /Rechenfeld/ })).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Deine Antwort €" })).toHaveValue("18");
  await expect(page.getByText("1 von 5 geschafft", { exact: false })).toBeVisible();
  expect(errors).toEqual([]);
});

test("calculation tasks are evaluated from the final answer only", async ({ page, request }) => {
  const round = await getTierparkRound(request);
  await page.goto(`/?bank=${round.bankId}`);
  await page.getByRole("textbox", { name: "Deine Antwort Uhr" }).fill("16");
  await page.getByRole("button", { name: "Antwort prüfen" }).click();
  await page.getByRole("button", { name: "Weiter" }).click();

  await expect(page.getByRole("textbox", { name: /Rechenfeld/ })).toHaveCount(0);
  await expect(page.locator(".calculation-line")).toHaveCount(1);
  await expect(page.locator(".formula")).toHaveText("");
  await page.getByRole("textbox", { name: "Deine Antwort €" }).fill("18");
  await page.getByRole("button", { name: "Antwort prüfen" }).click();

  await expect(page.getByText("Richtig! Sehr gut gerechnet.")).toBeVisible();
});

test("squirrel reacts to progress and a completed round awards a sticker", async ({ page, request }) => {
  const round = await getTierparkRound(request);
  const detail = await (await request.get(`/api/question-bank/${round.bankId}`)).json();
  await page.goto(`/?bank=${round.bankId}`);

  const completionOrder = [4, 0, 3, 1, 2];
  for (const [position, index] of completionOrder.entries()) {
    const task = detail.tasks[index];
    await page.locator(".steps").getByRole("button", { name: `Zu Aufgabe ${index + 1} wechseln` }).click();
    if (task.responseType === "binary") {
      await page.getByRole("button", { name: task.answer === "ja" ? "Ja, das stimmt." : "Nein, das stimmt nicht." }).click();
    } else if (task.responseType === "multiple") {
      await page.getByRole("button", { name: task.options[Number(task.answer)] }).click();
    } else {
      await page.locator(".answer-input input").fill(task.answer);
    }
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await expect(page.getByText("Richtig! Sehr gut gerechnet.")).toBeVisible();
    if (position === 0) {
      await expect(page.locator(".squirrel-progress")).toHaveClass(/progress-1/);
      await expect(page.getByText("Prima gestartet!", { exact: false })).toBeVisible();
    }
  }

  await expect(page.locator(".reward-burst")).toBeVisible();
  await expect(page.getByRole("button", { name: /Nächstes Abenteuer/ })).toBeVisible();
  await expect(page.locator(".reward-link strong")).toHaveText("1");
  await page.locator(".reward-link").click();
  await expect(page).toHaveURL("/rewards");
  await expect(page.locator(".sticker-card")).toHaveCount(15);
  await expect(page.locator(".sticker-card.is-unlocked")).toHaveCount(1);
});

test("switching tasks preserves drafts, hints, and wrong feedback", async ({ page, request }) => {
  const round = await getTierparkRound(request);
  await page.goto(`/?bank=${round.bankId}`);

  await page.locator(".answer-input input").fill("16");
  await page.getByRole("button", { name: "Tipp anzeigen" }).click();
  await page.locator(".steps").getByRole("button", { name: "Zu Aufgabe 4 wechseln" }).click();
  await page.locator(".answer-input input").fill("1");
  await page.getByRole("button", { name: "Antwort prüfen" }).click();
  await expect(page.getByText("Fast! Schau noch einmal auf die Angaben.")).toBeVisible();

  await page.locator(".steps").getByRole("button", { name: "Zu Aufgabe 1 wechseln" }).click();
  await expect(page.locator(".answer-input input")).toHaveValue("16");
  await expect(page.locator(".hint")).toBeVisible();

  await page.locator(".steps").getByRole("button", { name: "Zu Aufgabe 4 wechseln" }).click();
  await expect(page.locator(".answer-input input")).toHaveValue("1");
  await expect(page.getByText("Fast! Schau noch einmal auf die Angaben.")).toBeVisible();
});

test("the question bank offers at least fifteen scenes and opens a selected practice", async ({ page }) => {
  await page.goto("/library");
  await expect(page.getByRole("heading", { name: "Wähle dein nächstes Rechenabenteuer" })).toBeVisible();
  await expect.poll(() => page.locator(".library-card").count()).toBeGreaterThanOrEqual(15);

  const selectedCard = page.locator(".library-card").filter({ hasText: "Ausflug mit dem Bus" });
  await expect(selectedCard.locator("img")).toHaveAttribute("src", "/assets/busausflug-scene.png");
  await selectedCard.getByRole("link", { name: "Jetzt üben" }).click();
  await expect(page.getByRole("heading", { name: "Ausflug mit dem Bus" })).toBeVisible();
  await expect(page.getByText("Aufgabe 1 von 5", { exact: false })).toBeVisible();
});

test("only the AI button calls the generation API", async ({ page }) => {
  let generationCalls = 0;
  await page.route("**/api/practice-round", async (route) => {
    generationCalls += 1;
    await route.fulfill({ status: 502, contentType: "application/json", body: JSON.stringify({ error: "test" }) });
  });

  await page.goto("/library");
  expect(generationCalls).toBe(0);
  await page.getByRole("link", { name: "Neue AI-Aufgaben" }).click();
  await expect(page.getByText("Die AI-Aufgaben konnten nicht erzeugt werden. Bitte versuche es erneut.")).toBeVisible();
  expect(generationCalls).toBe(1);
});
