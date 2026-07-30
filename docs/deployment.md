# Deployment

## Production build

```bash
npm ci
npm run build
HOST=0.0.0.0 PORT=5173 npm start
```

The Express server serves `dist/` and the API from the same origin. A reverse
proxy should terminate TLS for public deployments.

## Docker Compose

```bash
cp .env.example .env
docker compose up --build -d
```

The built-in question bank works with an empty `OPENAI_API_KEY`. Configure the
key only to enable **Neue AI-Aufgaben**.

## Persistent data

Mount or back up:

```text
data/question-bank/
data/history/
runtime/generated/
```

The supplied Compose file already bind-mounts `data/history/scenes/` and
`runtime/`. The question bank changes when a generated AI round is accepted,
so add a persistent mount for `data/question-bank/` when those additions must
survive container replacement. History changes when a round is completed and
can be cleared from the UI.

Sticker rewards are stored in browser `localStorage`; they are not part of
server backups and do not synchronize across devices.

## Health check

```bash
curl http://127.0.0.1:5173/api/health
```

The response reports server health and whether AI mode is configured. It never
returns the API key.

## Operational notes

- Use one application process with the file-backed stores.
- Restrict filesystem permissions because history is user data.
- Set API keys through a secret manager in hosted environments.
- Restart Node after changing server files; Vite hot reload covers frontend
  code only.
- Stateless serverless filesystems are unsuitable unless storage is migrated.

For multiple replicas, public student accounts, or cross-device history and
rewards, migrate to authenticated database-backed storage.
