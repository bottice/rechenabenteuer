import { Check, ChevronLeft, ChevronRight, Lightbulb, Pencil, RotateCcw } from "lucide-react";

function Formula({ tokens }) {
  if (!tokens?.length) return null;
  return (
    <div className="formula" aria-label="Platz für deine Rechnung">
      <span className="calculation-line" aria-hidden="true" />
    </div>
  );
}

export default function TaskCard({
  task, index, answer, onAnswer, onCheck, feedback, showHint, onHint,
  onNavigate, answers, feedbackByTask, completed, allComplete, nextOpenIndex, onNextRound,
  archiveStatus = "idle", onArchiveRetry,
}) {
  const result = answer.result || "";
  const updateResult = (value) => onAnswer({ ...answer, result: value });
  const responseIsChoice = task.responseType === "binary" || task.responseType === "multiple";
  const choices = task.responseType === "binary"
    ? [{ value: "ja", label: "Ja, das stimmt." }, { value: "nein", label: "Nein, das stimmt nicht." }]
    : task.options.map((option, optionIndex) => ({ value: String(optionIndex), label: option }));
  const isComplete = Boolean(result);
  return (
    <section className={`task-card ${feedback ? `is-${feedback}` : ""}`}>
      <nav className="task-switcher" aria-label="Aufgaben wechseln">
        <button onClick={() => onNavigate(index - 1)} disabled={index === 0} aria-label="Vorherige Aufgabe"><ChevronLeft size={18} /></button>
        {[0, 1, 2, 3, 4].map((step) => (
          <button
            className={[
              step === index ? "active" : "",
              completed.includes(step) ? "done" : "",
              feedbackByTask[step] === "wrong" ? "wrong" : "",
              answers[step]?.result && !feedbackByTask[step] ? "draft" : "",
            ].filter(Boolean).join(" ")}
            onClick={() => onNavigate(step)}
            aria-label={`Zu Aufgabe ${step + 1} wechseln`}
            aria-current={step === index ? "step" : undefined}
            key={step}
          >
            {completed.includes(step) ? "✓" : step + 1}
          </button>
        ))}
        <button onClick={() => onNavigate(index + 1)} disabled={index === 4} aria-label="Nächste Aufgabe"><ChevronRight size={18} /></button>
      </nav>
      <div className="task-kicker">
        Aufgabe {index + 1} von 5 <span><Pencil size={15} /></span>
      </div>
      <h2>{task.prompt}</h2>
      <div className="answer-row">
        <Formula tokens={task.equationTokens} />
        {responseIsChoice ? (
          <div className={`choice-group ${task.responseType === "multiple" ? "is-reasoning" : ""}`} role="group" aria-label="Antwort auswählen">
            {choices.map((choice) => (
              <button
                className={result === choice.value ? "selected" : ""}
                onClick={() => updateResult(choice.value)}
                key={choice.value}
              >
                {choice.label}
              </button>
            ))}
          </div>
        ) : (
          <label className="answer-input">
            <span className="sr-only">Deine Antwort</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              value={result}
              onChange={(event) => updateResult(event.target.value.replace(/\D/g, "").slice(0, 3))}
              onKeyDown={(event) => event.key === "Enter" && onCheck()}
            />
            <b>{task.suffix}</b>
          </label>
        )}
      </div>
      {showHint ? <p className="hint"><Lightbulb size={18} />{task.hint}</p> : null}
      {feedback ? (
        <div className="feedback" role="status">
          <div>
            <strong>{feedback === "correct" ? "Richtig! Sehr gut gerechnet." : "Fast! Schau noch einmal auf die Angaben."}</strong>
            {archiveStatus === "saving" ? <small>Wird im Verlauf gespeichert …</small> : null}
            {archiveStatus === "saved" ? <small>Im Verlauf gespeichert.</small> : null}
            {archiveStatus === "error" ? <button className="archive-retry" onClick={onArchiveRetry}>Speichern erneut versuchen</button> : null}
          </div>
          {feedback === "correct" ? (
            <button onClick={allComplete ? onNextRound : () => onNavigate(nextOpenIndex)}>
              {allComplete ? "Nächstes Abenteuer" : index === 4 ? "Zur offenen Aufgabe" : "Weiter"} <Check size={18} />
            </button>
          ) : (
            <button onClick={() => onAnswer({ result: "", equation: [] })}>Noch einmal <RotateCcw size={17} /></button>
          )}
        </div>
      ) : (
        <div className="actions">
          <button className="primary" onClick={onCheck} disabled={!isComplete}>
            <Check size={23} /> Antwort prüfen
          </button>
          <button className="hint-button" onClick={onHint}>
            Tipp anzeigen <Lightbulb size={20} />
          </button>
        </div>
      )}
      <div className="task-navigation">
        <button onClick={() => onNavigate(index - 1)} disabled={index === 0}><ChevronLeft size={18} /> Vorherige Aufgabe</button>
        <span>{completed.length === 5 ? "Alle Aufgaben geschafft!" : `${5 - completed.length} noch offen`}</span>
        <button onClick={() => onNavigate(index + 1)} disabled={index === 4}>Nächste Aufgabe <ChevronRight size={18} /></button>
      </div>
    </section>
  );
}
