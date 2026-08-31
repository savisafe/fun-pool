"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon, SparkleIcon } from "@/components/icons";

type StoryScreenProps = {
  variant: "question" | "explain" | "success";
  onNext: () => void;
};

const content = {
  question: {
    marker: "БАССЕЙН СПАСЁН",
    aside: "А ПРОЕКТ?",
    title: <>Ксюша, ну и где<br /><em>всё-таки ТЗ?</em></>,
    description: "Пять фигур встали на свои места. Есть подозрение, что с требованиями сработает тот же принцип.",
    button: "Ладно, давай сделаем",
  },
  explain: {
    marker: "LEVEL 02",
    aside: "БЕЗ WORD НА 48 СТРАНИЦ",
    title: <>Создать ТЗ оказалось<br /><em>не так страшно</em></>,
    description: "Не надо знать слова «user flow» и «функциональные требования». ChatGPT задаст нормальные вопросы, а потом соберёт ответы в документ, который поймёт разработчик.",
    button: "Создать ТЗ",
  },
  success: {
    marker: "MISSION COMPLETE",
    aside: "РАЗРАБОТЧИК В СЕТИ",
    title: <>Ну вот.<br /><em>Не так уж и сложно 😏</em></>,
    description: "Где-то один разработчик только что перестал обновлять Telegram каждые семь минут.",
    button: "А ещё можно вот так",
  },
} as const;

export function StoryScreen({ variant, onNext }: StoryScreenProps) {
  const item = content[variant];
  return (
    <motion.section
      className={`story-screen story-${variant}`}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={`${variant}-title`}
    >
      <div className="story-orbit orbit-one" />
      <div className="story-orbit orbit-two" />
      <div className="story-center">
        <p className="eyebrow"><span>{item.marker}</span> {item.aside}</p>
        {variant === "success" ? <div className="success-icon"><SparkleIcon /></div> : null}
        <h1 id={`${variant}-title`}>{item.title}</h1>
        <p>{item.description}</p>
        <button type="button" className="button button-coral" onClick={onNext}>
          {item.button} <ArrowRightIcon />
        </button>
      </div>
      <div className="story-caption">Ненавязчивое напоминание № 17</div>
    </motion.section>
  );
}
