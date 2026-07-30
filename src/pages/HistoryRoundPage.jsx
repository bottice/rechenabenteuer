import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Scene from "../components/Scene";
import { useHistoryResource } from "./useHistoryResource";

const formatDate = (value) => new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeStyle: value.includes("T00:00:00") ? undefined : "short" }).format(new Date(value));

function displayAnswer(task) {
  if (task.responseType === "multiple") return task.options[Number(task.answer)];
  return `${task.answer} ${task.suffix}`.trim();
}

export default function HistoryRoundPage() {
  const { sceneId, roundId } = useParams();
  const state = useHistoryResource(`/api/history/${encodeURIComponent(sceneId)}/rounds/${encodeURIComponent(roundId)}`);
  return (
    <>
      <Header />
      <main className="detail-page round-detail-page">
        <Link className="back-link" to={`/history/${sceneId}`}><ArrowLeft size={18} /> Zurück zur Szene</Link>
        {state.status === "loading" ? <p className="history-message">Runde wird geladen …</p> : null}
        {state.status === "error" ? <p className="history-message is-error">Die Runde konnte nicht geladen werden.</p> : null}
        {state.status === "not-found" ? <p className="history-message">Diese Runde wurde nicht gefunden.</p> : null}
        {state.status === "ready" ? (
          <>
            <div className="round-detail-heading">
              <div><span>Rückblick</span><h1>{state.data.title}</h1></div>
              <p><CalendarDays size={17} /> {formatDate(state.data.round.createdAt)}</p>
            </div>
            <Scene round={{ ...state.data.round, title: state.data.title, sceneAlt: state.data.sceneAlt }} />
            <section className="round-solutions">
              <h2>Aufgaben und Lösungen</h2>
              {state.data.round.tasks.map((task, index) => (
                <article key={`${state.data.round.id}-${index}`}>
                  <span>{index + 1}</span>
                  <div><h3>{task.prompt}</h3><p>Lösung: <strong>{displayAnswer(task)}</strong></p><small>{task.hint}</small></div>
                </article>
              ))}
            </section>
          </>
        ) : null}
      </main>
    </>
  );
}
