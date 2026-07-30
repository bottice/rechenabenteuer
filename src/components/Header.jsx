import { Award, BookOpen, ChevronDown, Flame, Home, LibraryBig, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CompassLogo } from "./Icons";
import { getRewardCollection, REWARD_EVENT } from "../data/rewards";

export default function Header({ onRegenerate, generating }) {
  const { pathname } = useLocation();
  const isPractice = pathname === "/";
  const [rewardCount, setRewardCount] = useState(() => getRewardCollection().awards.length);

  useEffect(() => {
    const update = () => setRewardCount(getRewardCollection().awards.length);
    window.addEventListener(REWARD_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(REWARD_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="RechenAbenteuer Startseite">
        <CompassLogo />
        <span>Rechen<span>Abenteuer</span></span>
      </Link>
      <div className="divider" />
      <nav aria-label="Hauptnavigation">
        <Home size={19} strokeWidth={2.2} />
        <NavLink to="/" end>Übungen</NavLink>
        <b>·</b>
        <NavLink to="/library"><LibraryBig size={17} /> Aufgabenbank</NavLink>
        <b>·</b>
        <NavLink to="/history"><BookOpen size={17} /> Verlauf</NavLink>
      </nav>
      <NavLink className="mobile-history-link" to="/library" aria-label="Aufgabenbank">
        <LibraryBig size={20} />
      </NavLink>
      <NavLink className="mobile-history-link" to="/history" aria-label="Verlauf">
        <BookOpen size={20} />
      </NavLink>
      {isPractice ? <button className="generate-button" onClick={onRegenerate} disabled={generating}>
        <Sparkles size={18} />
        {generating ? "Neue Aufgaben …" : "Neue AI-Aufgaben"}
      </button> : <Link className="generate-button" to="/?ai=1">
        <Sparkles size={18} /> Neue AI-Aufgaben
      </Link>}
      <NavLink className="reward-link" to="/rewards" data-reward-target aria-label={`${rewardCount} Belohnungen`}>
        <Award size={22} />
        <span>Belohnungen</span>
        <strong>{rewardCount}</strong>
      </NavLink>
      <div className="streak" aria-label="12 Tage in Folge">
        <Flame size={25} fill="#ff7617" color="#ff7617" />
        <strong>12</strong><span>Tage in Folge</span>
      </div>
      <div className="profile">
        <div className="avatar" aria-hidden="true">👦🏻</div>
        <ChevronDown size={18} />
      </div>
    </header>
  );
}
