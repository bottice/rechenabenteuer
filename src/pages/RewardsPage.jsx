import { Award, Sparkles } from "lucide-react";
import Header from "../components/Header";
import { getRewardCollection, rewardCounts, STICKERS } from "../data/rewards";

export default function RewardsPage() {
  const collection = getRewardCollection();
  const counts = rewardCounts(collection);
  const unlocked = STICKERS.filter((sticker) => counts.get(sticker.id) > 0).length;

  return (
    <>
      <Header />
      <main className="history-page rewards-page">
        <section className="history-hero rewards-hero">
          <div>
            <span><Award size={19} /> Deine Belohnungen</span>
            <h1>Deine Tiersticker-Sammlung</h1>
            <p>Für jede vollständig gelöste Runde bekommst du einen neuen tierischen Begleiter.</p>
          </div>
          <div className="history-stat">
            <strong>{collection.awards.length}</strong>
            <span>{unlocked} von {STICKERS.length} Tieren entdeckt</span>
          </div>
        </section>
        <section className="sticker-collection" aria-label="Tiersticker-Sammlung">
          {STICKERS.map((sticker) => {
            const count = counts.get(sticker.id);
            const isUnlocked = count > 0;
            return (
              <article className={`sticker-card ${isUnlocked ? "is-unlocked" : "is-locked"}`} key={sticker.id}>
                <div className="sticker-frame">
                  <img src={sticker.image} alt={isUnlocked ? `${sticker.name}-Sticker` : "Noch nicht entdecktes Tier"} />
                  {count > 1 ? <strong>×{count}</strong> : null}
                  {!isUnlocked ? <span>?</span> : null}
                </div>
                <h2>{isUnlocked ? sticker.name : "Noch geheim"}</h2>
                <p>{isUnlocked ? <><Sparkles size={15} /> Gesammelt</> : "Löse eine Runde!"}</p>
              </article>
            );
          })}
        </section>
      </main>
    </>
  );
}
