"use client";
import { useEffect, useRef, useState } from "react";

/** Doodled self-portrait whose eyes follow the cursor. Swap for your scan via profile.portrait. */
export default function Eyes() {
  const ref = useRef<SVGSVGElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(9, d / 25);
      setP({ x: (dx / d) * m, y: (dy / d) * m });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 300 340" role="img" aria-label="Doodle of Anshika, eyes following your cursor" className="w-full max-w-sm mx-auto">
      <g fill="none" stroke="#2B2B33" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M62 150c-6-80 44-120 92-120s98 40 88 120c-6 70-44 120-90 120s-84-50-90-120z" fill="#fff" />
        <path d="M58 140c-4-70 36-115 96-112 62 3 98 50 90 112-20-30-50-50-90-50s-70 20-96 50z" fill="#2B2B33" />
        <path d="M100 232c14 14 70 14 92 0" stroke="#E0457B" strokeWidth="6" />
        <path d="M130 200c6 6 22 6 28 0" />
      </g>
      {[110, 190].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="165" rx="27" ry="24" fill="#fff" stroke="#2B2B33" strokeWidth="4" />
          <circle cx={cx + p.x} cy={165 + p.y} r="10" fill="#2B2B33" />
        </g>
      ))}
      {/* paintbrush */}
      <g transform="rotate(28 260 290)">
        <rect x="250" y="270" width="10" height="64" fill="#2F4BD8" stroke="#2B2B33" strokeWidth="3" />
        <path d="M248 270l7-26 7 26z" fill="#E0457B" stroke="#2B2B33" strokeWidth="3" />
      </g>
    </svg>
  );
}
