"use client";
import { useEffect, useRef, useState } from "react";

const COLORS = ["#302b34", "#ef6c62", "#4c8fb5", "#e8b84f", "#709f66"];

export default function MinimalDoodle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [color, setColor] = useState(COLORS[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 0.8;
  }, []);

  const position = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: ((event.clientX - rect.left) / rect.width) * canvas.width, y: ((event.clientY - rect.top) / rect.height) * canvas.height };
  };

  const start = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    const point = position(event);
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };

  const move = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const point = position(event);
    ctx.strokeStyle = color;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const save = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "tiny-doodle.png";
    link.click();
  };

  return (
    <div className="minimal-doodle">
      <div className="minimal-doodle-tools" aria-label="Crayon colours">
        {COLORS.map((swatch) => (
          <button
            key={swatch}
            type="button"
            aria-label={`Draw in ${swatch}`}
            aria-pressed={color === swatch}
            onClick={() => setColor(swatch)}
            style={{ "--crayon": swatch } as React.CSSProperties}
          />
        ))}
        <button type="button" className="minimal-clear" onClick={clear}>clear</button>
        <button type="button" className="minimal-clear" onClick={save}>save doodle</button>
      </div>
      <canvas ref={canvasRef} width={1000} height={250} aria-label="Draw a little doodle with your mouse, finger, or pen" onPointerDown={start} onPointerMove={move} onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }} />
    </div>
  );
}
