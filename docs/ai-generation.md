# AI generation

AI generation is optional. The built-in question bank remains fully usable
without an OpenAI API key.

## When OpenAI is called

Normal startup, selecting a round from `/library`, and starting the next round
use the local question bank and never call OpenAI.

OpenAI is called only when the user selects **Neue AI-Aufgaben**. A successful
round opens on the practice page and is added to
`data/question-bank/rounds.json` for future reuse.

Without a valid key, the AI endpoint reports that generation is unavailable. It
does not silently replace the requested AI round with a local bank round.

## Configuration

```dotenv
OPENAI_API_KEY=
OPENAI_TEXT_MODEL=gpt-5.6-terra
OPENAI_IMAGE_MODEL=gpt-image-2
```

The API key is read only by the Express server. Never expose it through a
`VITE_*` environment variable.

## Generation flow

1. The server requests a structured five-task round.
2. The model output is parsed and normalized.
3. The server recalculates and validates every answer.
4. A matching image prompt is built from the validated scene.
5. The image is generated under `runtime/generated/`.
6. The complete round is added to the question bank.
7. The round is returned to the browser.

The prompt and validators enforce short Grade 2 German, calculations within
100, multiplication factors from 1–10, whole euro prices, no division, no
negative results, and no more than three calculation steps.

Information boards remain accessible HTML layered over the illustration, so
generated artwork must not contain essential labels or UI.

If text or image generation fails, the endpoint returns an error and does not
silently substitute a bank round. Invalid content is never shown to a pupil or
stored in the bank.

## Cost, privacy, and public deployment

One new AI round can use both text and image API calls. Do not include student
names, personal details, or practice histories in prompts. Before public
deployment, add authentication and rate limiting and review the provider's
current pricing and data policies.
