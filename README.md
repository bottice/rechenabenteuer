# RechenAbenteuer

An AI-optional German mathematics practice app for second-grade primary school
students in Bavaria. Each round combines a familiar everyday scene, two
information boards, a matching original illustration, and five verified word
problems within the number range to 100.

![RechenAbenteuer interface](public/assets/design-concept.png)

## Features

- File-backed question bank with at least 15 curated everyday scenes
- Random bank round on startup and after each completed round
- Direct round selection from the question bank
- AI generation only through **Neue AI-Aufgaben**
- Successful AI rounds are added to the bank for later reuse
- Free navigation among all five tasks with preserved drafts and feedback
- Addition and subtraction up to 100 and multiplication with factors from 1–10
- Calculation working line with grading based only on the final answer
- Progress-aware squirrel reactions
- Completed-round history grouped by everyday situation
- Reward collection with 15 original circular animal stickers
- Responsive desktop and mobile layouts
- Separate printable worksheet generator included in the repository

## Requirements

- [Node.js 22](https://nodejs.org/)
- npm 10 or newer
- Optional: an OpenAI API key for **Neue AI-Aufgaben**

## Quick start

```bash
git clone <your-repository-url>
cd <repository-directory>
npm ci
cp .env.example .env
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

The built-in question bank works without `OPENAI_API_KEY`. To enable explicit
AI generation, add the key to `.env`:

```dotenv
OPENAI_API_KEY=your_key_here
```

Without a valid key, **Neue AI-Aufgaben** reports that AI generation is
unavailable; it does not silently substitute a local round. Never use a
`VITE_` prefix for the key because it must remain server-side.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production frontend bundle |
| `npm start` | Serve the production build |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run test:e2e:ui` | Open the Playwright test UI |

## Routes

| Route | Description |
| --- | --- |
| `/` | Current practice round |
| `/?bank=<bankId>` | Practise a selected question-bank round |
| `/?ai=1` | Request and open a new AI-generated round |
| `/library` | Browse the question bank |
| `/history` | Completed rounds grouped by everyday scene |
| `/history/:sceneId` | Completed rounds for one scene |
| `/history/:sceneId/rounds/:roundId` | Tasks and solutions for one round |
| `/rewards` | Collected animal stickers |

## Data storage

- Question bank: `data/question-bank/rounds.json`
- Completed rounds: `data/history/scenes/*.json`
- AI-generated images: `runtime/generated/`
- Active round and per-task state: browser `sessionStorage`
- Failed history writes awaiting retry: browser `localStorage`
- Sticker collection: browser `localStorage`

History starts empty. A round is archived only after all five answers have been
submitted correctly. Sticker progress is local to the browser and is not
synchronized between devices. See [docs/data-storage.md](docs/data-storage.md).

## Docker

```bash
docker compose up --build
```

The app is available at `http://127.0.0.1:5173`. The supplied Compose file
persists history and generated images. If AI-generated additions to the
question bank must survive container replacement, also persist
`data/question-bank/`.

## Testing

Install Chromium once:

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright suite covers desktop and mobile layouts, random startup rounds,
question-bank selection, AI-button behavior, task switching, draft
persistence, arbitrary completion order, final-answer-only grading, history
validation and clearing, sticker rewards, navigation persistence, overflow,
and browser console errors.

## Project structure

```text
src/                          React application
server/                       Express APIs, validation, AI, and file storage
public/assets/                Curated scene, character, and reward artwork
data/question-bank/           Curated and AI-generated practice rounds
data/history/                 Completed-round storage
runtime/generated/            AI-generated scene images
tests/                        Playwright end-to-end tests
docs/                         Architecture and deployment documentation
scripts/, templates/          Printable worksheet generation
```

## Documentation

- [Architecture](docs/architecture.md)
- [AI generation](docs/ai-generation.md)
- [Data storage](docs/data-storage.md)
- [Deployment](docs/deployment.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Educational scope

The content follows [AGENTS.md](AGENTS.md): tasks target Grade 2 in Bavaria,
avoid negative results and division, use whole euros, and keep multi-step
calculations to no more than three steps.

## License

Released under the [MIT License](LICENSE).
