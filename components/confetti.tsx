"use client";

import { motion } from "framer-motion";

const pieces = [
  [8, "#ff6b4a", -18], [15, "#f7cf55", 12], [23, "#40d8c2", -8], [31, "#9f7aea", 17],
  [39, "#ff7bb8", -14], [48, "#f7cf55", 9], [57, "#40d8c2", -20], [65, "#ff6b4a", 15],
  [73, "#9f7aea", -10], [82, "#ff7bb8", 18], [90, "#f7cf55", -16], [96, "#40d8c2", 10],
] as const;

export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map(([left, color, drift], index) => (
        <motion.i
          key={`${left}-${color}`}
          style={{ left: `${left}%`, backgroundColor: color }}
          initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "105vh", x: drift, rotate: index % 2 ? 460 : -380, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.8 + (index % 4) * 0.25, delay: (index % 5) * 0.11, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
