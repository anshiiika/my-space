"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import SectionTitle from "./SectionTitle";

const RATIOS = { "1:1": [1080, 1080], "4:5": [1080, 1350], "9:16": [1080, 1920] } as const;
type Ratio = keyof typeof RATIOS;

const THEMES = {
  ink: { bg: "#2B2B33", fg: "#F7F7F2", accent: "#FFD84A" },
  paint: { bg: "#E0457B", fg: "#FFFFFF", accent: "#2B2B33" },
  paper: { bg: "#EEF1F4", fg: "#2B2B33", accent: "#2F4BD8" },
} as const;
type Theme = keyof typeof THEMES;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawCard(canvas: HTMLCanvasElement, text: string, ratio: Ratio, theme: Theme, family: string) {
  const [w, h] = RATIOS[ratio];
  const t = THEMES[theme];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = t.fg;
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  const maxW = w - 220;
  const maxH = h - 560;
  let size = 96;
  let lines: string[] = [];
  for (; size >= 34; size -= 4) {
    ctx.font = `${size}px ${family}`;
    lines = wrap(ctx, text, maxW);
    if (lines.length * size * 1.25 <= maxH) break;
  }

  ctx.fillStyle = t.accent;
  ctx.font = `260px ${family}`;
  ctx.fillText("\u201C", 100, 300);

  ctx.fillStyle = t.fg;
  ctx.font = `${size}px ${family}`;
  const blockH = lines.length * size * 1.25;
  let y = Math.max(360, (h - blockH) / 2 + size * 0.4);
  for (const l of lines) {
    ctx.fillText(l, 110, y);
    y += size * 1.25;
  }

  ctx.font = `44px ${family}`;
  ctx.fillStyle = t.accent;
  ctx.fillText(profile.name, 110, h - 130);
  ctx.fillStyle = t.fg;
  ctx.globalAlpha = 0.75;
  ctx.font = `32px system-ui, sans-serif`;
  ctx.fillText(profile.site, 110, h - 84);
  ctx.globalAlpha = 1;
}

export default function ClipShare() {
  const sourceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState<string>(profile.pitch);
  const [selection, setSelection] = useState<string>("");
  const [ratio, setRatio] = useState<Ratio>("1:1");
  const [theme, setTheme] = useState<Theme>("ink");

  useEffect(() => {
    const onChange = () => {
      const sel = window.getSelection();
      const str = sel?.toString().trim() ?? "";
      const inside = sel?.anchorNode && sourceRef.current?.contains(sel.anchorNode);
      if (str.length >= 8 && inside) setSelection(str.slice(0, 280));
      else setSelection("");
    };
    document.addEventListener("selectionchange", onChange);
    return () => document.removeEventListener("selectionchange", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const family = getComputedStyle(document.body).getPropertyValue("--font-display") || "cursive";
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) drawCard(canvas, text, ratio, theme, family);
    });
    return () => {
      cancelled = true;
    };
  }, [text, ratio, theme]);

  const toBlob = useCallback(
    () => new Promise<Blob | null>((res) => canvasRef.current?.toBlob(res, "image/png")),
    []
  );

  const download = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "clip.png";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const share = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const file = new File([blob], "clip.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: `${text} (${profile.site})` });
        return;
      } catch {
        /* user cancelled */
      }
    }
    download();
  };

  return (
    <section id="demo" className="notebook-clip-share mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        title="Clip & Share, live"
        note="This is the feature I pitched and shipped on CNN-News18. Highlight any sentence in the page below and it becomes a card."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <div ref={sourceRef} data-no-page-turn className="sheet p-6 text-lg leading-relaxed">
          <p>
            Clip &amp; Share began with one question: what if a reader could lift a line from an article
            and send it as a beautiful card? Two months of iteration took it from sketch to a feature
            driving real engagement.
          </p>
          <button
            type="button"
            disabled={!selection}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => selection && setText(selection)}
            className="btn btn-primary mt-6 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {selection ? "Clip my selection" : "Select some text first"}
          </button>
        </div>

        <div className="sheet p-5">
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Card shape">
            {(Object.keys(RATIOS) as Ratio[]).map((r) => (
              <button key={r} type="button" className="chip" aria-pressed={ratio === r} onClick={() => setRatio(r)}>
                {r}
              </button>
            ))}
            <span className="mx-1 w-px bg-ink/30" />
            {(Object.keys(THEMES) as Theme[]).map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t}
              </button>
            ))}
          </div>
          <canvas
            ref={canvasRef}
            aria-label="Preview of your shareable card"
            className="mx-auto max-h-[460px] w-auto max-w-full border-2 border-ink"
          />
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={download} className="btn">Download image</button>
            <button type="button" onClick={share} className="btn btn-primary">Share</button>
          </div>
        </div>
      </div>
    </section>
  );
}
