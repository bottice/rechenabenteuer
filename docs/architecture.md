# Architecture

RechenAbenteuer is a small full-stack JavaScript application designed for
local use and single-instance deployments.

## Components

```text
Browser
  ├─ React + React Router
  ├─ sessionStorage: active round and per-task state
  └─ localStorage: history outbox and sticker collection
          │
          ▼
Express server
  ├─ Vite middleware in development
  ├─ static production bundle
  ├─ question-bank, practice, and history APIs
  ├─ deterministic math and completion validation
  └─ optional OpenAI generation
          │
          ▼
Local filesystem
  ├─ data/question-bank/rounds.json
  ├─ data/history/scenes/*.json
  └─ runtime/generated/*
```

## Frontend

`src/App.jsx` composes the practice, question-bank, nested history, and reward
routes.

The practice page preserves a separate draft, hint state, feedback state, and
correctness state for every task. Pupils can switch freely among all five tasks
and complete them in any order. The active round is mirrored to
`sessionStorage`, so route navigation does not reset progress.

The history synchronization layer writes a completed round to a versioned
browser outbox before sending it to the server. Failed writes are retried.
Sticker ownership is stored separately in `localStorage`; a completion
identifier prevents the same round from being rewarded twice.

## Backend

The Express server exposes:

- `GET /api/health`
- `GET /api/question-bank`
- `GET /api/question-bank/random?exclude=<bankId>`
- `GET /api/question-bank/:bankId`
- `POST /api/practice-round`
- `GET /api/history`
- `DELETE /api/history`
- `GET /api/history/:sceneId`
- `GET /api/history/:sceneId/rounds/:roundId`
- `POST /api/history/rounds`

Startup, library selection, and next-round selection read from the question
bank. Only **Neue AI-Aufgaben** calls the AI endpoint. Successful AI rounds are
validated and appended to the question bank.

AI output is untrusted input. The server checks its JSON shape, task count,
number range, operations, and answer consistency before returning or storing
it. A history submission must contain five completed tasks whose submitted
answers match the solutions. File writes are serialized and use a temporary
file plus atomic rename.

## Deployment boundary

The file stores are suitable for:

- local desktop use;
- a family or classroom instance;
- one Docker container with persistent volumes.

Multiple server processes require shared storage or a database. Public or
multi-user deployment also requires authentication and authorization.
Browser-local rewards require account-backed storage if they must synchronize
across browsers or devices.
