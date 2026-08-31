"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BusinessMockup } from "@/components/business-mockup";
import { Confetti } from "@/components/confetti";
import { RestartIcon } from "@/components/icons";
import { PoolTetris } from "@/components/pool-tetris";
import { PromptCard } from "@/components/prompt-card";
import { StoryScreen } from "@/components/story-screen";

type Stage = "game" | "question" | "explain" | "prompt" | "success" | "mockup";

type SavedProgress = {
  version: 1;
  stage: Stage;
  gameProgress: number;
};

const STORAGE_KEY = "ksyusha-handoff-progress";
const defaultProgress: SavedProgress = { version: 1, stage: "game", gameProgress: 0 };
const stageOrder: Stage[] = ["game", "question", "explain", "prompt", "success", "mockup"];

function isStage(value: unknown): value is Stage {
  return typeof value === "string" && stageOrder.includes(value as Stage);
}

function parseProgress(raw: string | null): SavedProgress {
  if (!raw) return defaultProgress;
  try {
    const saved = JSON.parse(raw) as Partial<SavedProgress>;
    if (saved.version === 1 && isStage(saved.stage)) {
      return {
        version: 1,
        stage: saved.stage,
        gameProgress: Math.max(0, Math.min(5, Number(saved.gameProgress) || 0)),
      };
    }
  } catch {
    return defaultProgress;
  }
  return defaultProgress;
}

function readProgress() {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return defaultProgress;
  }
}

export function HandoffExperience() {
  const [progress, setProgress] = useState<SavedProgress>(defaultProgress);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) setProgress(readProgress());
    });
    const syncFromAnotherTab = () => setProgress(readProgress());
    window.addEventListener("storage", syncFromAnotherTab);
    return () => {
      active = false;
      window.removeEventListener("storage", syncFromAnotherTab);
    };
  }, []);

  const saveProgress = (next: SavedProgress) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // В приватном режиме сценарий продолжит работать в рамках текущей вкладки.
    }
    setProgress(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goTo = (stage: Stage) => saveProgress({ ...progress, stage });

  const restart = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Нечего очищать, если хранилище недоступно.
    }
    setProgress(defaultProgress);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stageIndex = stageOrder.indexOf(progress.stage);

  return (
    <main className={`handoff-app stage-${progress.stage}`}>
      <header className="handoff-header">
        <a href="#main" className="handoff-logo" aria-label="В начало">
          <span>KS.</span><i />HANDOFF
        </a>
        {progress.stage !== "mockup" ? (
          <div className="stage-progress" aria-label={`Этап ${Math.min(stageIndex + 1, 5)} из 5`}>
            <span>{String(Math.min(stageIndex + 1, 5)).padStart(2, "0")}</span>
            <div>{[0, 1, 2, 3, 4].map((item) => <i key={item} className={item <= Math.min(stageIndex, 4) ? "active" : ""} />)}</div>
            <span>05</span>
          </div>
        ) : <span className="mockup-label">GENERATED CONCEPT</span>}
        <button type="button" className="restart-button" onClick={restart}>
          <RestartIcon /> <span>Начать заново</span>
        </button>
      </header>

      <div id="main">
        <AnimatePresence mode="wait">
          {progress.stage === "game" ? (
            <motion.div key="game" exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.35 }}>
              <PoolTetris
                initialProgress={progress.gameProgress}
                onProgress={(gameProgress) => saveProgress({ ...progress, gameProgress })}
                onWin={() => goTo("question")}
              />
            </motion.div>
          ) : null}
          {progress.stage === "question" ? <StoryScreen key="question" variant="question" onNext={() => goTo("explain")} /> : null}
          {progress.stage === "explain" ? <StoryScreen key="explain" variant="explain" onNext={() => goTo("prompt")} /> : null}
          {progress.stage === "prompt" ? <PromptCard key="prompt" onDone={() => goTo("success")} /> : null}
          {progress.stage === "success" ? (
            <div key="success">
              <Confetti />
              <StoryScreen variant="success" onNext={() => goTo("mockup")} />
            </div>
          ) : null}
          {progress.stage === "mockup" ? <BusinessMockup key="mockup" /> : null}
        </AnimatePresence>
      </div>
    </main>
  );
}
