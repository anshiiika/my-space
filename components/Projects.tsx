import { projects } from "@/data/projects";
import SectionTitle from "./SectionTitle";
import { tilt } from "@/lib/utils";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle title="Work I've shipped" note="Selected projects and contributions." />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <article key={p.title} className="sheet p-6" style={{ transform: tilt(i) }}>
            <h3 className="font-display text-3xl">{p.title}</h3>
            <p className="mt-1 text-sm text-ink/70">{p.stack.join(", ")}</p>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-[15px] leading-relaxed">
              {p.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            {p.link && (
              <a href={p.link} className="btn mt-5" target="_blank" rel="noreferrer">Visit project</a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
