import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import OpenAI from "openai";
import { taskSchema } from "./roundSchema.js";
import { validateRound } from "./validateRound.js";

const GENERATED_DIR = process.env.VERCEL
  ? path.join("/tmp", "rechenabenteuer-generated")
  : path.resolve("runtime/generated");
const TEXT_MODEL = process.env.OPENAI_TEXT_MODEL || "gpt-5.6-terra";
const IMAGE_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";

const instructions = `Erstelle eine neue Runde mit genau fünf eindeutigen Sachaufgaben für die 2. Klasse einer Grundschule in Bayern.
Schreibe kurzes, natürliches Deutsch. Verwende eine vertraute Alltagssituation, aber keinen Tierpark.
Aufgabenreihenfolge: Ablesen, Sachrechnen mit Geld, höchstens drei Rechenschritte, Multiplikation, eine kreative Denkaufgabe.
Addition und Subtraktion nur bis 100, keine negativen Zwischenwerte, keine Division. Multiplikationsfaktoren 1 bis 10.
Alle benötigten Angaben müssen auf den beiden Informationstafeln oder in der Aufgabe stehen.
Geldbeträge sind ganze Euro. Aufgabe 2 und 4 setzen requireEquationInputs=true. equationTokens enthält dort die vollständige Rechnung, aber die Zahlen werden später als leere Eingabefelder dargestellt; Euro-Zeichen dürfen in Tokens stehen.
validation beschreibt die Rechnung mit der üblichen Regel Punkt-vor-Strich. Für "Kann das stimmen?" steht claim für die behauptete Zahl.
Die fünfte Aufgabe variiert zwischen: Aussage prüfen (responseType=binary, Antwort ja/nein), Fehler verbessern (responseType=number) oder passende Rechnung auswählen (responseType=multiple, 3 plausible Optionen, answer ist der nullbasierte Index als Text, correctOption derselbe Index). Sie soll mathematische Vorstellung und Begründungsdenken fördern.
imagePrompt beschreibt dieselbe Szene als breite, freundliche Aquarellillustration. Keine Schrift, Zahlen, Logos oder UI im Bild; links und rechts Platz für HTML-Tafeln lassen.`;

async function createSceneImage(client, round) {
  await fs.mkdir(GENERATED_DIR, { recursive: true });
  const hash = crypto.createHash("sha256").update(round.imagePrompt).digest("hex").slice(0, 18);
  const filename = `${hash}.png`;
  const target = path.join(GENERATED_DIR, filename);
  try {
    await fs.access(target);
  } catch {
    const image = await client.images.generate({
      model: IMAGE_MODEL,
      prompt: round.imagePrompt,
      size: "1536x1024",
      quality: "medium",
    });
    const encoded = image.data?.[0]?.b64_json;
    if (!encoded) throw new Error("Image API returned no image data");
    await fs.writeFile(target, Buffer.from(encoded, "base64"));
  }
  return `/generated/${filename}`;
}

export async function generateAiRound(excludeTitles = []) {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await client.responses.create({
        model: TEXT_MODEL,
        reasoning: { effort: "low" },
        input: `${instructions}\nVermeide diese zuletzt verwendeten Themen: ${excludeTitles.join(", ") || "keine"}.`,
        text: {
          verbosity: "low",
          format: {
            type: "json_schema",
            name: "practice_round",
            strict: true,
            schema: taskSchema,
          },
        },
      });
      const round = validateRound(JSON.parse(response.output_text));
      round.sceneImage = await createSceneImage(client, round);
      round.source = "ai";
      return round;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
