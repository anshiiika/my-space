"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pocs, type Poc, type PocStatus } from "@/data/pocs";
import SectionTitle from "./SectionTitle";

const STATUSES: PocStatus[] = ["idea", "prototype", "validated", "shipped"];
const STATUS_COLOR: Record<PocStatus, string> = {
  idea: "bg-highlight",
  prototype: "bg-paint text-white",
  validated: "bg-blue-700 text-white",
  shipped: "bg-ink text-white",
};

export default function PocLab() {
  const [status, setStatus] = useState<PocStatus | "all">("all");
  const [tag, setTag] = useState<string | "all">("all");
  const [open, setOpen] = useState<Poc | null>(null);

  const tags = useMemo(() => Array.from(new Set(pocs.flatMap((p) => p.tags))).sort(), []);
  const list = useMemo(
    () =>
      [...pocs]
        .sort((a, b) => {
          if (!a.date && !b.date) return 0;
          if (!a.date) return -1;
          if (!b.date) return 1;
          return b.date.localeCompare(a.date);
        })
        .filter((p) => (status === "all" || p.status === status) && (tag === "all" || p.tags.includes(tag))),
    [status, tag]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="pocs" className="notebook-poc-lab mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        title="POC Lab"
        note="Experiments, half-ideas and proofs of concept: what I tried, what I learned, and how far each one got."
      />

      <div className="notebook-poc-filters" role="group" aria-label="Filter POCs">
        <label><span>Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value as PocStatus | "all")}>
            <option value="all">All statuses</option>
            {STATUSES.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label><span>Tag</span>
          <select value={tag} onChange={(event) => setTag(event.target.value)}>
            <option value="all">Any tag</option>
            {tags.map((value) => <option key={value} value={value}>#{value}</option>)}
          </select>
        </label>
      </div>

      <div className="notebook-poc-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setOpen(p)}
            className="sheet flex flex-col p-5 text-left transition-transform hover:-translate-y-1"
          >
            <span className={`self-start border-2 border-ink px-2 text-sm ${STATUS_COLOR[p.status]}`}>{p.status}</span>
            <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
            <p className="mt-1 flex-1 text-[15px] text-ink/80">{p.summary}</p>
            <p className="mt-3 text-sm text-ink/60">{p.stack.join(", ")}</p>
          </button>
        ))}
        {process.env.NODE_ENV === "development" && (
          <div className="flex flex-col justify-center border-2 border-dashed border-ink/50 p-5 text-sm text-ink/70">
            <p className="font-semibold">Dev only: add a POC</p>
            <p>Edit <code>data/pocs.ts</code>, add an object, save. It appears here.</p>
          </div>
        )}
        {list.length === 0 && <p className="text-ink/70">No POCs match these filters. Try &quot;all&quot;.</p>}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              className="sheet max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6"
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={`border-2 border-ink px-2 text-sm ${STATUS_COLOR[open.status]}`}>{open.status}</span>
                  <h3 className="mt-3 font-display text-4xl">{open.title}</h3>
                  <p className="text-sm text-ink/60">{open.date ? `${open.date} · ` : ""}{open.stack.join(", ")}</p>
                </div>
                <button type="button" className="btn" onClick={() => setOpen(null)} autoFocus>Close</button>
              </div>
              <dl className="mt-5 space-y-4">
                <div><dt className="font-semibold text-cobalt">Hypothesis</dt><dd>{open.hypothesis}</dd></div>
                <div><dt className="font-semibold text-cobalt">What I learned</dt><dd>{open.learnings}</dd></div>
              </dl>
              {open.demo?.startsWith("http") && (
                <iframe
                  src={open.demo}
                  title={`${open.title} live demo`}
                  className="mt-5 h-72 w-full border-2 border-ink"
                  sandbox="allow-scripts allow-same-origin"
                  loading="lazy"
                />
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                {open.demo && (
                  <a className="btn btn-primary" href={open.demo} onClick={() => open.demo?.startsWith("#") && setOpen(null)}
                     {...(open.demo.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                    Open demo
                  </a>
                )}
                {open.repo && <a className="btn" href={open.repo} target="_blank" rel="noreferrer">View code</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
