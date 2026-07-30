# Data storage

## Question bank

Curated and successfully generated AI rounds are stored in:

```text
data/question-bank/rounds.json
```

Each entry contains a stable bank ID, scene metadata, an illustration path,
information panels, and five validated tasks. The built-in bank contains at
least 15 everyday scenes. Startup and next-round selection read this file and
do not call OpenAI.

## Practice history

Completed rounds are stored as one JSON file per scene:

```text
data/history/scenes/<scene-id>.json
```

Each file contains scene metadata, known image URLs, and completed rounds. A
stable completion ID makes browser retries idempotent.

History starts empty. The server writes a round only after confirming that it
contains five completed tasks and that all submitted answers match. The clear
button on `/history` calls `DELETE /api/history` and removes stored history
scene files.

## Browser storage

- `sessionStorage` preserves the active round, task drafts, hints, feedback,
  and progress for the current tab.
- A versioned `localStorage` outbox preserves completed rounds until the server
  confirms the write.
- `localStorage` key `rechenabenteuer:rewards:v1` stores sticker ownership and
  award counts.

One sticker is awarded per unique completed round. The 15 sticker illustrations
are static assets under `public/assets/rewards/`. Rewards are browser-local,
are not synchronized across devices, and are not removed when server history
is cleared.

## Generated images

AI-generated illustrations are written under:

```text
runtime/generated/
```

Generated runtime files are ignored by Git.

## Git policy and backups

Personal files under `data/history/scenes/` are ignored. Directory markers and
sanitized examples may be committed. The question bank is product content and
is committed, while generated runtime images are not.

Back up:

```text
data/question-bank/
data/history/
runtime/generated/
```

Browser session state, pending history writes, and rewards are not part of a
server backup.
