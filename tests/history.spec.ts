import { expect, test } from "@playwright/test";
import { collectRuntimeErrors } from "./helpers";

test("only completed rounds are grouped by scene and open round details", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name === "mobile-chromium", "History mutation is covered once; mobile layout has its own test.");
  const errors = collectRuntimeErrors(page);
  const bankResponse = await request.get("/api/question-bank");
  const bank = await bankResponse.json();
  const tierparkSummary = bank.rounds.find((round) => round.title === "Besuch im Tierpark");
  const tierpark = await (await request.get(`/api/question-bank/${tierparkSummary.bankId}`)).json();
  const before = await (await request.get("/api/history")).json();
  const completionId = `e2e-${testInfo.project.name}-${Date.now()}`;

  const incompleteResponse = await request.post("/api/history/rounds", {
    data: {
      completionId: `${completionId}-incomplete`,
      round: tierpark,
      completedTasks: [0],
      answers: [tierpark.tasks[0].answer],
    },
  });
  expect(incompleteResponse.status()).toBe(400);
  const afterIncomplete = await (await request.get("/api/history")).json();
  expect(afterIncomplete.scenes.reduce((sum, scene) => sum + scene.rounds.length, 0))
    .toBe(before.scenes.reduce((sum, scene) => sum + scene.rounds.length, 0));

  const completeResponse = await request.post("/api/history/rounds", {
    data: {
      completionId,
      round: tierpark,
      completedTasks: [0, 1, 2, 3, 4],
      answers: tierpark.tasks.map((task) => task.answer),
    },
  });
  expect(completeResponse.status()).toBe(201);

  await page.goto("/history");

  await expect(page.getByRole("heading", { name: "Deine bisherigen Rechenabenteuer" })).toBeVisible();
  const tierparkLink = page.locator('a[href="/history/besuch-im-tierpark"]');
  await expect(tierparkLink).toBeVisible();
  await tierparkLink.click();

  await expect(page).toHaveURL("/history/besuch-im-tierpark");
  await expect(page.getByRole("heading", { name: "Besuch im Tierpark" })).toBeVisible();
  const rounds = page.locator('a[href^="/history/besuch-im-tierpark/rounds/"]');
  await expect(rounds.first()).toBeVisible();
  await rounds.first().click();

  await expect(page).toHaveURL(/\/history\/besuch-im-tierpark\/rounds\//);
  await expect(page.getByRole("heading", { name: "Aufgaben und Lösungen" })).toBeVisible();
  await expect(page.locator(".round-solutions article")).toHaveCount(5);
  await page.goto("/history");
  await page.getByRole("button", { name: "Verlauf leeren" }).click();
  await page.getByRole("button", { name: "Wirklich alles löschen?" }).click();
  await expect(page.locator(".history-stat strong")).toHaveText("0");
  await expect(page.getByText("Keine passenden Aufgaben gefunden.")).toBeVisible();
  expect(errors).toEqual([]);
});

test("health endpoint does not expose secrets", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.status).toBe("ok");
  expect(typeof body.ai).toBe("boolean");
  expect(JSON.stringify(body)).not.toContain("OPENAI_API_KEY");
});
