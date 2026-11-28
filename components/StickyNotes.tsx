"use client";

import { motion, useReducedMotion } from 'framer-motion';

const notes = [
  'same girl, different ideas',
  'same curiosity, bigger questions',
  'curious, creative, analytical, a little chaotic, always learning',
  '2+ years, 2 ideas shipped to production',
];

export default function StickyNotes() {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col gap-4 mt-4">
      {notes.map((text, i) => (
        <motion.div
          key={i}
          className="bg-paper p-2 rounded shadow-sm text-sm"
          style={{
            transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 5}deg)`,
          }}
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
        >
          {text}
        </motion.div>
      ))}
    </div>
  );
}
