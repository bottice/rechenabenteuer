import { useEffect, useRef } from "react";

export default function RewardBurst({ sticker, onDone }) {
  const burstRef = useRef(null);

  useEffect(() => {
    const target = document.querySelector("[data-reward-target]");
    const burst = burstRef.current;
    if (target && burst) {
      const rect = target.getBoundingClientRect();
      burst.style.setProperty("--reward-x", `${rect.left + rect.width / 2 - window.innerWidth / 2}px`);
      burst.style.setProperty("--reward-y", `${rect.top + rect.height / 2 - window.innerHeight / 2}px`);
    }
    const timer = window.setTimeout(onDone, 2100);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="reward-burst" ref={burstRef} role="status" aria-live="polite">
      <div className="reward-rays" />
      <strong>Neue Belohnung!</strong>
      <img src={sticker.image} alt={`${sticker.name}-Sticker erhalten`} />
      <span>{sticker.name}</span>
    </div>
  );
}
