"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Hero from "./Hero";
import ClipShare from "./ClipShare";
import NotebookProjects from "./NotebookProjects";
import IdeaLab from "./IdeaLab";
import PocLab from "./PocLab";
import Gallery from "./Gallery";
import Doodle from "./Doodle";
import Contact from "./Contact";

function ProjectsOne() { return <NotebookProjects start={0} />; }
function ProjectsTwo() { return <NotebookProjects start={2} />; }
function ArtPage() { return <Gallery includeDoodle={false} />; }
function DoodlePage() {
  return (
    <section id="doodle" className="notebook-doodle-page">
      <div className="notebook-doodle-intro">
        <span className="notebook-page-kicker">A little guest page</span>
        <h2>Leave a doodle</h2>
        <p>Add a little ink to my sketchbook.</p>
        <p className="notebook-doodle-prompt">Pick a colour, draw something small, and leave your mark.</p>
      </div>
      <div className="notebook-doodle-board"><Doodle /></div>
    </section>
  );
}

const spreads = [
  { title: "Welcome to my space", id: "top", Content: Hero },
  { title: "Clip & Share, live", id: "demo", Content: ClipShare },
  { title: "What I shipped · 01", id: "work", Content: ProjectsOne },
  { title: "What I shipped · 02", id: "work-2", Content: ProjectsTwo },
  { title: "Idea Lab", id: "ideas", Content: IdeaLab },
  { title: "My POCs", id: "pocs", Content: PocLab },
  { title: "My artworks", id: "art", Content: ArtPage },
  { title: "Leave a doodle", id: "doodle", Content: DoodlePage },
  { title: "Write me a postcard", id: "contact", Content: Contact },
];

function SpreadView({ index }: { index: number }) {
  const Content = spreads[index].Content;
  return <Content />;
}

export default function Sketchbook() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const spreadRef = useRef<HTMLDivElement>(null);

  const turnTo = useCallback((next: number) => {
    const bounded = Math.max(0, Math.min(spreads.length - 1, next));
    if (bounded === page) return;
    setDirection(bounded > page ? 1 : -1);
    setPage(bounded);
  }, [page]);

  const turn = useCallback((step: number) => turnTo(page + step), [page, turnTo]);

  useEffect(() => {
    spreadRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "ArrowRight") turn(1);
      if (event.key === "ArrowLeft") turn(-1);
    };
    const onHashChange = () => {
      const index = spreads.findIndex((spread) => `#${spread.id}` === window.location.hash);
      if (index >= 0) turnTo(index);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [turn, turnTo]);

  const handlePageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select, label, canvas, [role='dialog'], [data-no-page-turn]")) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    turn(event.clientX >= bounds.left + bounds.width / 2 ? 1 : -1);
  };

  return (
    <main className="sketchbook-scene">
      <div className="sketchbook-wrap">
        <div className="book-title">ANSHIKA’S SKETCHBOOK <span>PORTFOLIO · 2025</span></div>
        <div
          ref={spreadRef}
          className="sketchbook-spread notebook-background"
          onClick={handlePageClick}
          aria-label="Open sketchbook. Click the right page to turn forward or the left page to go back."
        >
          <div className="sketchbook-leaf-area">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0.55, rotateY: direction > 0 ? 5 : -5, x: direction > 0 ? 14 : -14 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0.45, rotateY: direction > 0 ? -5 : 5, x: direction > 0 ? -14 : 14 }}
                transition={{ duration: reduceMotion ? 0.12 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: direction > 0 ? "left center" : "right center" }}
                className="sketchbook-leaf"
              >
                <SpreadView index={page} />
              </motion.div>
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); turn(-1); }}
            disabled={page === 0}
            aria-label="Turn to previous spread"
            className="page-turn page-turn-left"
          >‹</button>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); turn(1); }}
            disabled={page === spreads.length - 1}
            aria-label="Turn to next spread"
            className="page-turn page-turn-right"
          >›</button>
          <span className="spread-page-number">{String(page + 1).padStart(2, "0")} / {String(spreads.length).padStart(2, "0")}</span>
        </div>
        <p className="sketchbook-hint">Click either side to turn a page · use ← →</p>
      </div>
    </main>
  );
}
