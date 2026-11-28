"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GirlCaricature() {
  const figureRef = useRef<HTMLDivElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const followPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = figureRef.current?.getBoundingClientRect();
      if (!bounds) return;
      const x = (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
      const y = (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2);
      setGaze({ x: Math.max(-1, Math.min(1, x)) * 6, y: Math.max(-1, Math.min(1, y)) * 4 });
    };

    window.addEventListener("pointermove", followPointer, { passive: true });
    return () => window.removeEventListener("pointermove", followPointer);
  }, []);

  return (
    <div className="minimal-hero-creature minimal-hero-girl" ref={figureRef}>
      <Image
        src="/art/girl-caricature.png"
        alt="Hand-drawn cartoon girl with long curly hair, a black top, and blue jeans"
        width={736}
        height={981}
        priority
        unoptimized
      />
      <svg className="minimal-hero-gaze" viewBox="0 0 736 981" aria-hidden="true" preserveAspectRatio="none">
        {/* Cover the original pupils, then redraw them at the pointer position. */}
        <circle cx="318" cy="329" r="26" fill="#fffaf5" />
        <circle cx="427" cy="329" r="26" fill="#fffaf5" />
        <g transform={`translate(${gaze.x} ${gaze.y})`}>
          <circle cx="318" cy="329" r="22" fill="#241b19" />
          <circle cx="427" cy="329" r="22" fill="#241b19" />
          <circle cx="311" cy="320" r="4" fill="#fffaf6" />
          <circle cx="420" cy="320" r="4" fill="#fffaf6" />
        </g>
      </svg>
    </div>
  );
}
