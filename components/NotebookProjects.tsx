import { projects } from "@/data/projects";
import SectionTitle from "./SectionTitle";

export default function NotebookProjects({ start = 0 }: { start?: number }) {
  const selection = projects.slice(start, start + 2);
  return (
    <section id={start === 0 ? "work" : `work-${start}`} className="notebook-project-spread">
      <SectionTitle title={start === 0 ? "What I shipped · 01" : "What I shipped · 02"} note="Selected projects and contributions." />
      <div className="notebook-project-grid">
        {selection.map((project, index) => (
          <article key={project.title} className="notebook-project-card">
            <span className="notebook-project-number">0{start + index + 1}</span>
            <h3>{project.title}</h3>
            <p className="notebook-project-stack">{project.stack.join(" · ")}</p>
            <ul className="notebook-project-details">
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
