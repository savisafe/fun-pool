"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon, DownloadIcon, RotateIcon } from "@/components/icons";

type Cell = readonly [number, number];

type Piece = {
  name: string;
  color: string;
  shadow: string;
  targetX: number;
  targetY: number;
  targetRotation: number;
  rotations: readonly (readonly Cell[])[];
};

const COLS = 8;
const ROWS = 10;

const pieces: readonly Piece[] = [
  {
    name: "Лапша",
    color: "#ff6b4a",
    shadow: "#c9361d",
    targetX: 1,
    targetY: 5,
    targetRotation: 1,
    rotations: [
      [[0, 0], [1, 0], [2, 0]],
      [[0, 0], [0, 1], [0, 2]],
    ],
  },
  {
    name: "Круг для серьёзных людей",
    color: "#f7cf55",
    shadow: "#cb9f23",
    targetX: 5,
    targetY: 5,
    targetRotation: 0,
    rotations: [[[0, 0], [1, 0], [0, 1], [1, 1]]],
  },
  {
    name: "Уголок отдыха",
    color: "#9f7aea",
    shadow: "#6949b2",
    targetX: 3,
    targetY: 7,
    targetRotation: 1,
    rotations: [
      [[0, 0], [1, 0], [0, 1]],
      [[0, 0], [0, 1], [1, 1]],
      [[1, 0], [0, 1], [1, 1]],
      [[0, 0], [1, 0], [1, 1]],
    ],
  },
  {
    name: "Зонтик",
    color: "#ff7bb8",
    shadow: "#bf3f7a",
    targetX: 0,
    targetY: 8,
    targetRotation: 0,
    rotations: [
      [[0, 0], [1, 0], [2, 0], [1, 1]],
      [[1, 0], [0, 1], [1, 1], [1, 2]],
      [[1, 0], [0, 1], [1, 1], [2, 1]],
      [[0, 0], [0, 1], [1, 1], [0, 2]],
    ],
  },
  {
    name: "Волна",
    color: "#40d8c2",
    shadow: "#159580",
    targetX: 4,
    targetY: 7,
    targetRotation: 0,
    rotations: [
      [[0, 0], [1, 0], [1, 1], [2, 1]],
      [[1, 0], [0, 1], [1, 1], [0, 2]],
    ],
  },
];

const allTargetCells = new Set(
  pieces.flatMap((piece) =>
    piece.rotations[piece.targetRotation].map(
      ([x, y]) => `${piece.targetX + x}:${piece.targetY + y}`,
    ),
  ),
);

function getBounds(cells: readonly Cell[]) {
  let width = 1;
  let height = 1;
  for (const [x, y] of cells) {
    width = Math.max(width, x + 1);
    height = Math.max(height, y + 1);
  }
  return { width, height };
}

function cellKey(x: number, y: number) {
  return `${x}:${y}`;
}

type PoolTetrisProps = {
  initialProgress: number;
  onProgress: (value: number) => void;
  onWin: () => void;
};

export function PoolTetris({ initialProgress, onProgress, onWin }: PoolTetrisProps) {
  const safeProgress = Math.min(initialProgress, pieces.length - 1);
  const [pieceIndex, setPieceIndex] = useState(safeProgress);
  const [x, setX] = useState(2);
  const [rotation, setRotation] = useState(0);
  const [dropping, setDropping] = useState(false);
  const [feedback, setFeedback] = useState("Двигай фигуру и закрой подсвеченную протечку");
  const [attempt, setAttempt] = useState(0);

  const piece = pieces[pieceIndex];
  const cells = piece.rotations[rotation];
  const bounds = getBounds(cells);

  const completedCells = useMemo(() => {
    const result = new Map<string, string>();
    pieces.slice(0, pieceIndex).forEach((donePiece) => {
      donePiece.rotations[donePiece.targetRotation].forEach(([cellX, cellY]) => {
        result.set(cellKey(donePiece.targetX + cellX, donePiece.targetY + cellY), donePiece.color);
      });
    });
    return result;
  }, [pieceIndex]);

  const targetCells = useMemo(
    () =>
      new Set(
        piece.rotations[piece.targetRotation].map(([cellX, cellY]) =>
          cellKey(piece.targetX + cellX, piece.targetY + cellY),
        ),
      ),
    [piece],
  );

  const move = useCallback(
    (direction: -1 | 1) => {
      if (dropping) return;
      setX((current) => Math.max(0, Math.min(COLS - bounds.width, current + direction)));
    },
    [bounds.width, dropping],
  );

  const rotate = useCallback(() => {
    if (dropping || piece.rotations.length === 1) return;
    const nextRotation = (rotation + 1) % piece.rotations.length;
    const nextBounds = getBounds(piece.rotations[nextRotation]);
    setRotation(nextRotation);
    setX((current) => Math.min(current, COLS - nextBounds.width));
  }, [dropping, piece, rotation]);

  const drop = useCallback(() => {
    if (dropping) return;
    setDropping(true);
    setAttempt((current) => current + 1);

    window.setTimeout(() => {
      const isCorrect = x === piece.targetX && rotation === piece.targetRotation;
      if (!isCorrect) {
        setFeedback(
          rotation !== piece.targetRotation
            ? "Почти. Кажется, надувашку надо повернуть"
            : "Мимо бассейна. Классика — попробуй ещё раз",
        );
        setDropping(false);
        return;
      }

      const nextProgress = pieceIndex + 1;
      onProgress(nextProgress);
      setFeedback(nextProgress === pieces.length ? "Бассейн спасён. Как и дедлайн. Почти." : "Идеально. Ещё немного инженерии");

      window.setTimeout(() => {
        if (nextProgress === pieces.length) {
          onWin();
          return;
        }
        setPieceIndex(nextProgress);
        setX(2);
        setRotation(0);
        setDropping(false);
      }, 650);
    }, 480);
  }, [dropping, onProgress, onWin, piece, pieceIndex, rotation, x]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " "].includes(event.key)) {
        event.preventDefault();
      }
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowUp") rotate();
      if (event.key === "ArrowDown" || event.key === " ") drop();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drop, move, rotate]);

  return (
    <section className="game-shell" aria-labelledby="game-title">
      <div className="game-copy">
        <p className="eyebrow"><span>LEVEL 01</span> Бриф всё ещё загружается</p>
        <h1 id="game-title">Пока ждём ТЗ,<br /><em>соберем бассейн</em></h1>
        <p className="game-lead">
          Закрой 5 протечек фигурами. Это быстрее, чем ещё раз написать «Ксюш, ну что там?»
        </p>

        <div className="game-status" aria-live="polite">
          <div className="game-status-top">
            <span>Готовность бассейна</span>
            <strong>{pieceIndex} / {pieces.length}</strong>
          </div>
          <div className="game-progress-track">
            <motion.div
              className="game-progress-value"
              animate={{ width: `${(pieceIndex / pieces.length) * 100}%` }}
            />
          </div>
          <p key={`${pieceIndex}-${attempt}`}>{feedback}</p>
        </div>

        <div className="desktop-hint">
          <kbd>←</kbd><kbd>→</kbd> двигать <kbd>↑</kbd> повернуть <kbd>space</kbd> бросить
        </div>
      </div>

      <div className="game-area">
        <div className="pool-topline">
          <span>POOL 01</span>
          <span>WATER OK <i /></span>
        </div>
        <div className="pool-board" aria-label="Игровое поле бассейна">
          <div className="water-glow" />
          {Array.from({ length: ROWS * COLS }, (_, index) => {
            const cellX = index % COLS;
            const cellY = Math.floor(index / COLS);
            const key = cellKey(cellX, cellY);
            const completedColor = completedCells.get(key);
            const isTile = cellY >= 5 && !allTargetCells.has(key);
            const isTarget = targetCells.has(key);
            return (
              <div
                key={key}
                className={`pool-cell ${isTile ? "pool-tile" : ""} ${isTarget ? "target-cell" : ""}`}
                style={completedColor ? { backgroundColor: completedColor } : undefined}
              />
            );
          })}

          <motion.div
            key={pieceIndex}
            className="falling-piece"
            initial={{ opacity: 0, top: "1%", scale: 0.82 }}
            animate={{
              opacity: 1,
              left: `${x * (100 / COLS)}%`,
              top: dropping ? `${piece.targetY * (100 / ROWS)}%` : "4%",
              scale: 1,
            }}
            transition={dropping ? { top: { duration: 0.42, ease: [0.5, 0, 0.75, 0] }, left: { duration: 0.12 } } : { duration: 0.16 }}
            style={{
              width: `${bounds.width * (100 / COLS)}%`,
              height: `${bounds.height * (100 / ROWS)}%`,
              gridTemplateColumns: `repeat(${bounds.width}, 1fr)`,
              gridTemplateRows: `repeat(${bounds.height}, 1fr)`,
            }}
            aria-label={`Текущая фигура: ${piece.name}`}
          >
            {cells.map(([cellX, cellY]) => (
              <div
                key={`${cellX}-${cellY}`}
                className="piece-cell"
                style={{
                  gridColumn: cellX + 1,
                  gridRow: cellY + 1,
                  backgroundColor: piece.color,
                  boxShadow: `inset 0 -5px 0 ${piece.shadow}, inset 0 2px 0 rgba(255,255,255,.4)`,
                }}
              />
            ))}
          </motion.div>

          <div className="pool-depth"><span>1.4 m</span><span>1.8 m</span></div>
        </div>

        <div className="game-controls" aria-label="Управление игрой">
          <button type="button" onClick={() => move(-1)} disabled={dropping} aria-label="Двигать влево">
            <ArrowLeftIcon />
          </button>
          <button type="button" onClick={rotate} disabled={dropping || piece.rotations.length === 1} aria-label="Повернуть фигуру">
            <RotateIcon />
          </button>
          <button type="button" onClick={() => move(1)} disabled={dropping} aria-label="Двигать вправо">
            <ArrowRightIcon />
          </button>
          <button className="drop-button" type="button" onClick={drop} disabled={dropping}>
            <DownloadIcon /> Бросить
          </button>
        </div>
      </div>
    </section>
  );
}
