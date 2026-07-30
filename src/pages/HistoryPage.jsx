import { useEffect, useMemo, useState } from "react";
import { BookOpen, CalendarDays, Image as ImageIcon, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { clearPendingHistory, mergePendingHistory, waitForHistoryWrites } from "../data/historySync";

export default function HistoryPage() {
  const [history, setHistory] = useState({ scenes: [] });
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("loading");
  const [clearState, setClearState] = useState("idle");

  useEffect(() => {
    const controller = new AbortController();
    waitForHistoryWrites()
      .then(() => fetch("/api/history", { signal: controller.signal }))
      .then((response) => {
        if (!response.ok) throw new Error("history");
        return response.json();
      })
      .then((data) => {
        setHistory(mergePendingHistory(data));
        setStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const scenes = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("de");
    if (!normalized) return history.scenes;
    return history.scenes.filter((scene) =>
      scene.title.toLocaleLowerCase("de").includes(normalized)
      || scene.rounds.some((round) => round.tasks.some((task) =>
        task.prompt.toLocaleLowerCase("de").includes(normalized))),
    );
  }, [history.scenes, query]);

  const roundCount = history.scenes.reduce((sum, scene) => sum + scene.rounds.length, 0);

  const clearAllHistory = async () => {
    if (clearState === "confirm") {
      setClearState("clearing");
      try {
        const response = await fetch("/api/history", { method: "DELETE" });
        if (!response.ok) throw new Error("clear");
        clearPendingHistory();
        setHistory({ scenes: [] });
        setClearState("idle");
      } catch {
        setClearState("error");
      }
      return;
    }
    setClearState("confirm");
  };

  return (
    <>
      <Header />
      <main className="history-page">
        <section className="history-hero">
          <div>
            <span><BookOpen size={19} /> Aufgabenarchiv</span>
            <h1>Deine bisherigen Rechenabenteuer</h1>
            <p>Alle abgeschlossenen Runden sind nach Alltagssituationen geordnet.</p>
          </div>
          <div className="history-stat">
            <strong>{roundCount}</strong>
            <span>{roundCount === 1 ? "gespeicherte Runde" : "gespeicherte Runden"}</span>
          </div>
        </section>
        <div className="history-tools">
          <label className="history-search">
            <Search size={20} />
            <span className="sr-only">Historische Aufgaben durchsuchen</span>
            <input type="search" placeholder="Nach Szene oder Aufgabe suchen …" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <button className={`clear-history ${clearState === "confirm" ? "is-confirming" : ""}`} onClick={clearAllHistory} disabled={roundCount === 0 || clearState === "clearing"}>
            <Trash2 size={18} />
            {clearState === "confirm" ? "Wirklich alles löschen?" : clearState === "clearing" ? "Wird gelöscht …" : "Verlauf leeren"}
          </button>
        </div>
        {clearState === "confirm" ? <p className="clear-note">Klicke noch einmal, um alle gespeicherten Runden endgültig zu löschen.</p> : null}
        {clearState === "error" ? <p className="clear-note is-error">Der Verlauf konnte nicht gelöscht werden.</p> : null}
        {status === "loading" ? <p className="history-message">Verlauf wird geladen …</p> : null}
        {status === "error" ? <p className="history-message is-error">Der Verlauf konnte nicht geladen werden.</p> : null}
        {status === "ready" && scenes.length === 0 ? <p className="history-message">Keine passenden Aufgaben gefunden.</p> : null}
        <div className="history-scenes">
          {scenes.map((scene) => {
            const image = scene.rounds[0]?.sceneImage || scene.images.at(-1)?.url;
            return (
              <Link className="history-scene history-scene-link" to={`/history/${scene.id}`} key={scene.id}>
                <div className="history-scene-cover">
                  {image ? <img src={image} alt={scene.sceneAlt} /> : <ImageIcon />}
                  <div>
                    <h2>{scene.title}</h2>
                    <p><CalendarDays size={17} /> {scene.rounds.length} {scene.rounds.length === 1 ? "Runde" : "Runden"}</p>
                    <span>Szene öffnen →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </>
  );
}
