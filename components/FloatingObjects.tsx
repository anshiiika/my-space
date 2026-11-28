"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { heroLayers } from '@/data/hero';
import Image from 'next/image';

export default function FloatingObjects() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="absolute inset-0 pointer-events-none">
      {heroLayers.map((layer, i) => (
        <motion.div
          key={layer.src}
          initial={shouldReduce ? { opacity: 1 } : { y: 20, opacity: 0 }}
          animate={shouldReduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 120,
            delay: layer.delay,
          }}
          className="absolute"
          style={{
            // Simple centering; adjust as needed for real layout
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) translateZ(${layer.depth * 10}px)`,
          }}
        >
          <Image src={layer.src} alt="" width={80} height={80} />
        </motion.div>
      ))}
    </div>
  );
}
