"use client";

import { profile } from '@/data/profile';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Creature from './Creature';
import { creatures } from '@/data/creatures';

export default function SketchHero() {
  return (
    <section className="relative min-h-screen bg-paper text-ink flex flex-col items-center justify-center p-8">
      <div className="text-center max-w-2xl">
        <h1 className="font-handwritten text-5xl md:text-7xl mb-4">{profile.name}</h1>
        <p className="font-handwritten text-2xl md:text-3xl mb-6">{profile.role}</p>
        <p className="text-lg md:text-xl">{profile.pitch}</p>
      </div>
      {/* Little crayon creatures */}
      {creatures.map((c, i) => (
        <Creature key={i} src={c.src} style={{ left: c.x, top: c.y, transform: `rotate(${c.rotate}deg)` }} />
      ))}
    </section>
  );
}
