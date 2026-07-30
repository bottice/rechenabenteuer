import { useEffect, useMemo, useState } from "react";
import { LibraryBig, Play, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const sourceLabels = {
  ai: "AI-generiert",
  curated: "Geprüfte Aufgabe",
  history: "Aus dem Verlauf",
};

export default function QuestionBankPage() {
  const [rounds, setRounds] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/question-bank", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("question-bank");
        return response.json();
      })
      .then((data) => {
        setRounds(data.rounds);
        setStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const filteredRounds = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("de");
    if (!normalized) return rounds;
    return rounds.filter((round) =>
      round.title.toLocaleLowerCase("de").includes(normalized)
      || round.tasks.some((task) => task.prompt.toLocaleLowerCase("de").includes(normalized)));
  }, [query, rounds]);

  return (
    <>
      <Header />
      <main className="history-page library-page">
        <section className="history-hero library-hero">
          <div>
            <span><LibraryBig size={19} /> Aufgabenbank</span>
            <h1>Wähle dein nächstes Rechenabenteuer</h1>
            <p>Entdecke Alltagssituationen, übe fünf Aufgaben und sammle die abgeschlossene Runde im Verlauf.</p>
          </div>
          <div className="history-stat">
            <strong>{rounds.length}</strong>
            <span>verfügbare Szenen</span>
          </div>
        </section>
        <label className="history-search">
          <Search size={20} />
          <span className="sr-only">Aufgabenbank durchsuchen</span>
          <input type="search" placeholder="Nach Alltagsszene suchen …" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        {status === "loading" ? <p className="history-message">Aufgabenbank wird geladen …</p> : null}
        {status === "error" ? <p className="history-message is-error">Die Aufgabenbank konnte nicht geladen werden.</p> : null}
        {status === "ready" && filteredRounds.length === 0 ? <p className="history-message">Keine passende Szene gefunden.</p> : null}
        <div className="library-grid">
          {filteredRounds.map((round) => (
            <article className="library-card" key={round.bankId}>
              <div className="library-card-image">
                <img src={round.sceneImage} alt={round.sceneAlt} />
                <span>{sourceLabels[round.source] || "Gespeicherte Aufgabe"}</span>
              </div>
              <div className="library-card-body">
                <h2>{round.title}</h2>
                <p>5 Aufgaben · Zahlenraum bis 100</p>
                <Link to={`/?bank=${encodeURIComponent(round.bankId)}`}>
                  <Play size={17} fill="currentColor" /> Jetzt üben
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
