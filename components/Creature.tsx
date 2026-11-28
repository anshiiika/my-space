import Image from 'next/image';
import { motion, type MotionStyle } from 'framer-motion';

// Simple crayon‑style creature – replace src with real PNGs later.
export default function Creature({ src, style }: { src: string; style?: MotionStyle }) {
  return (
    <motion.div
      className="absolute"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 80, delay: Math.random() * 0.5 }}
      style={style}
    >
      <Image src={src} alt="creature" width={80} height={80} />
    </motion.div>
  );
}
