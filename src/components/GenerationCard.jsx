import { AlertCircle, Check, Image, RefreshCw, Sparkles } from "lucide-react";

const stages = [
  { icon: Sparkles, label: "Neues Thema wird ausgesucht" },
  { icon: Check, label: "Aufgaben werden geprüft" },
  { icon: Image, label: "Das neue Bild wird gemalt" },
];

export default function GenerationCard({ stage, error, onRetry }) {
  if (error) {
    return (
      <section className="generation-card is-error" role="alert">
        <AlertCircle />
        <h2>Das neue Abenteuer braucht noch einen Moment.</h2>
        <p>{error}</p>
        <button onClick={onRetry}><RefreshCw size={18} /> Noch einmal versuchen</button>
      </section>
    );
  }
  return (
    <section className="generation-card" aria-live="polite">
      <div className="generation-orbit"><Sparkles /></div>
      <h2>Dein nächstes RechenAbenteuer entsteht …</h2>
      <div className="generation-stages">
        {stages.map(({ icon: Icon, label }, index) => (
          <div className={index <= stage ? "active" : ""} key={label}>
            <span>{index < stage ? <Check /> : <Icon />}</span>
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
