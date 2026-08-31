"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightIcon, CheckIcon, CopyIcon, SparkleIcon } from "@/components/icons";

export const TZ_PROMPT = "Ты бизнес-аналитик и product manager. Задай мне последовательно 20 вопросов о моём бизнесе, будущем сайте, клиентах, услугах, структуре, функциональности, дизайне, контенте, интеграциях и ограничениях. Не составляй ТЗ сразу. Сначала собери всю необходимую информацию вопросами. После моих ответов сформируй структурированное техническое задание для разработчика сайта.";

type PromptCardProps = {
  onDone: () => void;
};

export function PromptCard({ onDone }: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    const legacyCopy = () => {
      const textarea = document.createElement("textarea");
      textarea.value = TZ_PROMPT;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(TZ_PROMPT);
      } else {
        legacyCopy();
      }
    } catch {
      legacyCopy();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.section
      className="prompt-screen"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      aria-labelledby="prompt-title"
    >
      <div className="prompt-copy">
        <p className="eyebrow"><span>ПЛАН Б</span> Спойлер: он рабочий</p>
        <h1 id="prompt-title">Вот prompt.<br /><em>Осталось нажать Copy.</em></h1>
        <div className="howto-list">
          <span>01</span><p>Скопируй текст</p>
          <span>02</span><p>Вставь его в ChatGPT</p>
          <span>03</span><p>Ответь на вопросы — честно, без «ну ты сам придумай»</p>
        </div>
      </div>

      <div className="prompt-panel">
        <div className="prompt-panel-head">
          <div><SparkleIcon /><span>prompt_for_tz.txt</span></div>
          <span>{TZ_PROMPT.length} знаков</span>
        </div>
        <blockquote>{TZ_PROMPT}</blockquote>
        <div className="prompt-actions">
          <button type="button" className="button button-light" onClick={copyPrompt}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Скопировано" : "Copy prompt"}
          </button>
          <a className="button button-outline-light" href="https://chatgpt.com/" target="_blank" rel="noreferrer">
            Открыть ChatGPT <ArrowRightIcon />
          </a>
        </div>
        <p className="prompt-note">Вставь prompt в новый чат и просто отвечай на вопросы. В конце получится то самое ТЗ.</p>
      </div>

      <button type="button" className="button done-button" onClick={onDone}>
        Готово, я сделала ТЗ <CheckIcon />
      </button>
    </motion.section>
  );
}
