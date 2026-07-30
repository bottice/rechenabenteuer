import { ArrowLeft, CalendarDays, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import { useHistoryResource } from "./useHistoryResource";

const sourceLabels = {
  ai: "AI-generiert",
  curated: "Redaktionell geprüft",
  completed: "Abgeschlossene Runde",
  pending: "Wird noch gespeichert",
  fallback: "Lokale Ersatzrunde",
  "client-fallback": "Lokale Ersatzrunde",
};
const formatDate = (value) => new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: value.includes("T00:00:00") ? undefined : "short" }).format(new Date(value));

export default function HistoryScenePage() {
  const { sceneId } = useParams();
  const state = useHistoryResource(`/api/history/${encodeURIComponent(sceneId)}`);
  return (
    <>
      <Header />
      <main className="detail-page">
        <Link className="back-link" to="/history"><ArrowLeft size={18} /> Alle Alltagsszenen</Link>
        {state.status === "loading" ? <p className="history-message">Szene wird geladen …</p> : null}
        {state.status === "error" ? <p className="history-message is-error">Die Szene konnte nicht geladen werden.</p> : null}
        {state.status === "not-found" ? <p className="history-message">Diese Szene wurde nicht gefunden.</p> : null}
        {state.status === "ready" ? (
          <>
            <section className="scene-detail-hero">
              <img src={state.data.rounds[0]?.sceneImage || state.data.images.at(-1)?.url} alt={state.data.sceneAlt} />
              <div>
                <span>Alltagsszene</span>
                <h1>{state.data.title}</h1>
                <p><CalendarDays size={18} /> {state.data.rounds.length} abgeschlossene {state.data.rounds.length === 1 ? "Runde" : "Runden"}</p>
              </div>
            </section>
            <section className="round-list">
              <h2>Gespeicherte Runden</h2>
              {state.data.rounds.map((round, index) => (
                <Link to={`/history/${sceneId}/rounds/${round.id}`} key={round.id}>
                  <span className="round-number">{state.data.rounds.length - index}</span>
                  <span><strong>Runde vom {formatDate(round.createdAt)}</strong><small>{sourceLabels[round.source] || round.source} · 5 Aufgaben</small></span>
                  <ChevronRight />
                </Link>
              ))}
            </section>
          </>
        ) : null}
      </main>
    </>
  );
}
