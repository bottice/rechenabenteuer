import { Info, ListChecks } from "lucide-react";

export default function Scene({ round }) {
  return (
    <div className="scene" aria-label={`${round.title} mit zwei Informationstafeln`}>
      <img src={round.sceneImage} alt={round.sceneAlt} />
      {round.boards.map((board, boardIndex) => (
        <section className={`info-board ${boardIndex === 0 ? "hours" : "prices"}`} key={board.title}>
          <h2>
            {boardIndex === 0 ? <Info /> : <span className="ticket-icon"><ListChecks /></span>}
            {board.title}
          </h2>
          {board.rows.map((row) => (
            <div key={`${row.label}-${row.value}`}><span>{row.label}</span><strong>{row.value}</strong></div>
          ))}
        </section>
      ))}
    </div>
  );
}
