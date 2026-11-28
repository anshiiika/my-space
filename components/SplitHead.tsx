"use client";

import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

// Simple split‑head using a plain <img> tag (easier for debugging).
export default function SplitHead() {
  const src = profile.portrait ?? '/portrait.png';
  return (
    <div className="relative w-full h-full">
      {/* Top half */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
        className="absolute inset-0"
      >
        <img
          src={src}
          alt={`Portrait top of ${profile.name}`}
          className="object-contain w-full h-full"
          style={{
            clipPath: 'polygon(0 0,100% 0,100% 45%,0 45%)',
          }}
        />
      </motion.div>
      {/* Bottom half stays */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: 0 }}
        className="absolute inset-0"
      >
        <img
          src={src}
          alt={`Portrait bottom of ${profile.name}`}
          className="object-contain w-full h-full"
          style={{
            clipPath: 'polygon(0 45%,100% 45%,100% 100%,0 100%)',
          }}
        />
      </motion.div>
    </div>
  );
}

