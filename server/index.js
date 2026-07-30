import path from "node:path";
import express from "express";
import { createServer as createViteServer } from "vite";
import app, { root } from "./app.js";

const port = Number(process.env.PORT || 5173);
const host = process.env.HOST || "127.0.0.1";
const production = process.env.NODE_ENV === "production";

if (production) {
  app.use(express.static(path.join(root, "dist")));
  app.use((_request, response) => response.sendFile(path.join(root, "dist/index.html")));
} else {
  const vite = await createViteServer({
    root,
    server: {
      middlewareMode: true,
      hmr: { host: "127.0.0.1", port: port + 10000 },
    },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, host, () => {
  console.log(`RechenAbenteuer läuft auf http://${host}:${port}`);
  console.log(process.env.OPENAI_API_KEY ? "AI-Modus aktiv" : "Aufgabenbank-Modus aktiv");
});
