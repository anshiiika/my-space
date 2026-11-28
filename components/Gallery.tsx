"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { artworks, type Artwork } from "@/data/artworks";
import SectionTitle from "./SectionTitle";
import Doodle from "./Doodle";

function Piece({ a }: { a: Artwork }) {
  return a.src ? (
    <Image src={a.src} alt={`${a.title}, ${a.medium}`} width={a.width} height={a.height} className="h-auto w-full" />
  ) : (
    <div style={{ background: a.color, aspectRatio: `${a.width} / ${a.height}` }} className="grid place-items-center">
      <span className="bg-white/90 px-2 text-sm">image coming soon</span>
    </div>
  );
}

export default function Gallery({ includeDoodle = true }: { includeDoodle?: boolean }) {
  const [open, setOpen] = useState<Artwork | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="art" className="notebook-gallery mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        title="The gallery"
        note="Drawing and painting taught me composition, colour and restraint. I use all three when I lay out an interface."
      />
      <div className="notebook-artwork-grid">
        {artworks.map((a) => (
          <button
            key={a.title}
            type="button"
            onClick={() => setOpen(a)}
            className="notebook-artwork sheet block w-full p-2 text-left"
          >
            <Piece a={a} />
            <p className="mt-2 px-1 font-display text-xl">{a.title}</p>
            <p className="px-1 pb-1 text-sm text-ink/70">{a.medium}, {a.year}</p>
          </button>
        ))}
      </div>

      {includeDoodle && (
        <>
          <h3 className="mb-3 mt-14 font-display text-3xl">Leave a doodle</h3>
          <Doodle />
        </>
      )}

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4" onClick={() => setOpen(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="sheet max-h-[92vh] w-full max-w-xl overflow-y-auto p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Piece a={open} />
            <div className="flex items-start justify-between gap-3 p-3">
              <div>
                <h4 className="font-display text-2xl">{open.title}</h4>
                <p className="text-sm text-ink/70">{open.medium}, {open.year}</p>
                <p className="mt-2">{open.note}</p>
              </div>
              <button type="button" className="btn" onClick={() => setOpen(null)} autoFocus>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
