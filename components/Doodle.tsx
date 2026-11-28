"use client";
import { useEffect, useRef, useState } from "react";

const COLORS = ["#2B2B33", "#E0457B", "#2F4BD8", "#FFD84A"];

export default function Doodle() {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [color, setColor] = useState(COLORS[0]);

  const clear = () => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
  };
  useEffect(clear, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const { x, y } = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = pos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };
  const up = () => (drawing.current = false);

  const save = () => {
    const a = document.createElement("a");
    a.href = ref.current!.toDataURL("image/png");
    a.download = "my-doodle.png";
    a.click();
  };

  return (
    <div className="sheet p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`Use colour ${c}`}
            aria-pressed={color === c}
            onClick={() => setColor(c)}
            className="h-8 w-8 border-2 border-ink aria-pressed:scale-110 aria-pressed:ring-2 aria-pressed:ring-cobalt"
            style={{ background: c }}
          />
        ))}
        <button type="button" className="chip ml-auto" onClick={clear}>Clear</button>
        <button type="button" className="chip" onClick={save}>Save doodle</button>
      </div>
      <canvas
        ref={ref}
        width={900}
        height={420}
        aria-label="Drawing canvas. Draw with mouse, finger or pen."
        className="w-full touch-none border-2 border-ink"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
      />
    </div>
  );
}
