import { CalendarDays, CheckSquare, Clock3 } from "lucide-react";

export default function Sidebar({ current, completed, answers, feedbackByTask, onNavigate }) {
  const progress = completed.length;
  const progressStates = [
    { badge: "✏️", message: <>Los geht&apos;s!<br />Du schaffst das.</> },
    { badge: "✨", message: <>Prima gestartet!<br />Weiter so.</> },
    { badge: "⭐", message: <>Schon zwei geschafft!<br />Du wirst immer sicherer.</> },
    { badge: "🌟", message: <>Mehr als die Hälfte!<br />Stark gerechnet.</> },
    { badge: "🎉", message: <>Nur noch eine Aufgabe!<br />Fast am Ziel.</> },
    { badge: "🏆", message: <>Runde geschafft!<br />Dein Sticker wartet.</> },
  ];
  const state = progressStates[progress];
  return (
    <aside className="sidebar">
      <section className="progress-panel">
        <h2>Dein Fortschritt</h2>
        <div className="steps">
          {[0, 1, 2, 3, 4].map((step) => (
            <button
              className={[
                step === current ? "active" : "",
                completed.includes(step) ? "done" : "",
                feedbackByTask[step] === "wrong" ? "wrong" : "",
                answers[step]?.result && !feedbackByTask[step] ? "draft" : "",
              ].filter(Boolean).join(" ")}
              onClick={() => onNavigate(step)}
              aria-label={`Zu Aufgabe ${step + 1} wechseln`}
              aria-current={step === current ? "step" : undefined}
              key={step}
            >
              {completed.includes(step) ? "✓" : step + 1}
            </button>
          ))}
        </div>
        <p><strong>{completed.length}</strong> von 5 geschafft</p>
        <div className={`squirrel-progress progress-${progress}`}>
          <span aria-hidden="true">{state.badge}</span>
          <img src="/assets/squirrel.png" alt={`Fröhliches Eichhörnchen: ${progress} von 5 Aufgaben geschafft`} />
        </div>
        <div className="encouragement">{state.message}</div>
      </section>
      <section className="today-panel">
        <div className="panel-title"><h2>Heute</h2><CalendarDays size={23} /></div>
        <div className="today-row"><Clock3 color="#efa300" /><strong>10</strong> Minuten</div>
        <div className="today-row"><CheckSquare color="#5da729" /><strong>{Math.max(3, completed.length)}</strong> Aufgaben</div>
      </section>
    </aside>
  );
}
