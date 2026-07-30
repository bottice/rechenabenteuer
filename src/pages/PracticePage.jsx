import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Scene from "../components/Scene";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import GenerationCard from "../components/GenerationCard";
import RewardBurst from "../components/RewardBurst";
import { archiveRound } from "../data/historySync";
import { awardSticker } from "../data/rewards";

const PRACTICE_STORAGE_KEY = "rechenabenteuer:practice:v3";

function newCompletionId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadPracticeState(ignoreStoredState = false) {
  if (!ignoreStoredState) {
  try {
    const stored = JSON.parse(sessionStorage.getItem(PRACTICE_STORAGE_KEY));
    if (stored?.session?.tasks?.length === 5 && Number.isInteger(stored.current)) return stored;
  } catch {
    // A damaged or outdated session simply starts a fresh round.
  }
  }
  return {
    session: null,
    completionId: newCompletionId(),
    current: 0,
    answers: {},
    feedbackByTask: {},
    hintsByTask: {},
    completed: [],
    recentTitles: [],
  };
}

export default function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedBankId = searchParams.get("bank");
  const wantsAiRound = searchParams.get("ai") === "1";
  const [initialState] = useState(() => loadPracticeState(Boolean(requestedBankId || wantsAiRound)));
  const [session, setSession] = useState(initialState.session);
  const [completionId, setCompletionId] = useState(initialState.completionId);
  const [current, setCurrent] = useState(initialState.current);
  const [answers, setAnswers] = useState(initialState.answers);
  const [feedbackByTask, setFeedbackByTask] = useState(initialState.feedbackByTask || {});
  const [hintsByTask, setHintsByTask] = useState(initialState.hintsByTask || {});
  const [completed, setCompleted] = useState(initialState.completed);
  const [generating, setGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState(0);
  const [generationError, setGenerationError] = useState("");
  const [loadingRound, setLoadingRound] = useState(!initialState.session);
  const [archiveStatus, setArchiveStatus] = useState("idle");
  const [recentTitles, setRecentTitles] = useState(initialState.recentTitles);
  const [earnedSticker, setEarnedSticker] = useState(null);
  const requestId = useRef(0);
  const archivedIds = useRef(new Set());
  const requestedRound = useRef("");
  const task = session?.tasks[current];

  useEffect(() => () => { requestId.current += 1; }, []);

  useEffect(() => {
    if (!session) return;
    sessionStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify({
      session,
      completionId,
      current,
      answers,
      feedbackByTask,
      hintsByTask,
      completed,
      recentTitles,
    }));
  }, [session, completionId, current, answers, feedbackByTask, hintsByTask, completed, recentTitles]);

  const resetRound = (round) => {
    setSession(round);
    setCompletionId(newCompletionId());
    setCurrent(0);
    setAnswers({});
    setFeedbackByTask({});
    setHintsByTask({});
    setCompleted([]);
    setArchiveStatus("idle");
  };

  const loadBankRound = async (bankId, excludeBankId) => {
    setLoadingRound(true);
    setGenerationError("");
    try {
      const url = bankId
        ? `/api/question-bank/${encodeURIComponent(bankId)}`
        : `/api/question-bank/random${excludeBankId ? `?exclude=${encodeURIComponent(excludeBankId)}` : ""}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("bank");
      const round = await response.json();
      resetRound(round);
      setRecentTitles((titles) => [...titles, round.title].slice(-6));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setGenerationError("Die Aufgabenbank konnte keine Runde laden.");
    } finally {
      setLoadingRound(false);
    }
  };

  useEffect(() => {
    if (wantsAiRound && requestedRound.current !== "ai") {
      requestedRound.current = "ai";
      setSearchParams({}, { replace: true });
      void regenerate();
      return;
    }
    if (requestedBankId && requestedRound.current !== requestedBankId) {
      requestedRound.current = requestedBankId;
      void loadBankRound(requestedBankId);
      return;
    }
    if (!requestedBankId && !wantsAiRound && !session && !requestedRound.current) {
      requestedRound.current = "random";
      void loadBankRound();
    }
  }, [requestedBankId, wantsAiRound]);

  const saveCompletedRound = async (completedTasks, submittedAnswers) => {
    if (archivedIds.current.has(completionId)) return;
    if (completedTasks.length !== 5) return;
    archivedIds.current.add(completionId);
    setArchiveStatus("saving");
    try {
      await archiveRound({
        completionId,
        completedAt: new Date().toISOString(),
        round: session,
        completedTasks,
        answers: submittedAnswers,
      });
      setArchiveStatus("saved");
      const sticker = awardSticker(completionId);
      if (sticker) setEarnedSticker(sticker);
    } catch {
      archivedIds.current.delete(completionId);
      setArchiveStatus("error");
    }
  };

  const archiveCompletedRound = () => {
    const completedTasks = completed.slice().sort((left, right) => left - right);
    const submittedAnswers = session.tasks.map((_, index) => String(answers[index]?.result ?? "").trim().toLowerCase());
    return saveCompletedRound(completedTasks, submittedAnswers);
  };

  useEffect(() => {
    if (session && completed.length === 5) {
      void archiveCompletedRound();
    }
    // Recover a completed round restored from sessionStorage after a reload.
    // The completion id makes this retry idempotent on the server.
  }, [session, completionId, completed.length]);

  const regenerate = async () => {
    const activeRequest = requestId.current + 1;
    requestId.current = activeRequest;
    setGenerating(true);
    setGenerationError("");
    setGenerationStage(0);
    const stageTimer = window.setInterval(() => {
      setGenerationStage((value) => Math.min(value + 1, 2));
    }, 900);
    try {
      const request = fetch("/api/practice-round", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ excludeTitles: recentTitles }),
      });
      const [response] = await Promise.all([
        request,
        new Promise((resolve) => window.setTimeout(resolve, 1800)),
      ]);
      if (!response.ok) throw new Error("Die neue Runde konnte nicht geladen werden.");
      const nextRound = await response.json();
      if (activeRequest !== requestId.current) return;
      resetRound(nextRound);
      setRecentTitles((titles) => [...titles, nextRound.title].slice(-6));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      if (activeRequest !== requestId.current) return;
      setGenerationError("Die AI-Aufgaben konnten nicht erzeugt werden. Bitte versuche es erneut.");
    } finally {
      window.clearInterval(stageTimer);
      if (activeRequest === requestId.current) setGenerating(false);
    }
  };

  const check = () => {
    if (!task) return;
    const answer = answers[current] || { result: "", equation: [] };
    const normalized = String(answer.result).trim().toLowerCase();
    const correct = normalized === task.answer;
    setFeedbackByTask((items) => ({ ...items, [current]: correct ? "correct" : "wrong" }));
    if (correct) {
      const nextCompleted = completed.includes(current) ? completed : [...completed, current];
      setCompleted(nextCompleted);
      if (nextCompleted.length === 5) {
        void saveCompletedRound(
          nextCompleted.slice().sort((left, right) => left - right),
          session.tasks.map((_, index) => (
            index === current ? normalized : String(answers[index]?.result ?? "").trim().toLowerCase()
          )),
        );
      }
    }
  };

  const navigateTask = (index) => {
    if (index < 0 || index > 4) return;
    setCurrent(index);
    window.setTimeout(() => document.querySelector(".task-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 0);
  };

  const nextOpenTask = () => {
    for (let offset = 1; offset <= 5; offset += 1) {
      const candidate = (current + offset) % 5;
      if (!completed.includes(candidate)) return candidate;
    }
    return current;
  };

  return (
    <>
      <Header onRegenerate={regenerate} generating={generating} />
      {earnedSticker ? <RewardBurst sticker={earnedSticker} onDone={() => setEarnedSticker(null)} /> : null}
      <main className="page">
        <section className="workspace">
          <div className="workspace-heading">
            <h1>{session?.title || "Deine nächste Runde"}</h1>
            <span>Zahlenraum bis 100</span>
          </div>
          {session ? <Scene round={session} /> : null}
          {generating || loadingRound || generationError ? (
            <GenerationCard stage={generationStage} error={generationError} onRetry={regenerate} />
          ) : task ? <TaskCard
            task={task}
            index={current}
            answer={answers[current] ?? { result: "", equation: [] }}
            onAnswer={(value) => {
              setAnswers((items) => ({ ...items, [current]: value }));
              setFeedbackByTask((items) => ({ ...items, [current]: undefined }));
            }}
            onCheck={check}
            feedback={feedbackByTask[current] || null}
            showHint={Boolean(hintsByTask[current])}
            onHint={() => setHintsByTask((items) => ({ ...items, [current]: true }))}
            onNavigate={navigateTask}
            answers={answers}
            feedbackByTask={feedbackByTask}
            completed={completed}
            allComplete={completed.length === 5}
            nextOpenIndex={nextOpenTask()}
            onNextRound={() => loadBankRound(null, session.bankId)}
            archiveStatus={completed.length === 5 && feedbackByTask[current] === "correct" ? archiveStatus : "idle"}
            onArchiveRetry={() => void archiveCompletedRound()}
          /> : null}
        </section>
        <Sidebar
          current={current}
          completed={completed}
          answers={answers}
          feedbackByTask={feedbackByTask}
          onNavigate={navigateTask}
        />
      </main>
    </>
  );
}
