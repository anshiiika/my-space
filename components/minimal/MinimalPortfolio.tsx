import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pocs } from "@/data/pocs";
import ClipShare from "@/components/ClipShare";
import CrayonCreature from "./CrayonCreature";
import GirlCaricature from "./GirlCaricature";
import MinimalDoodle from "./MinimalDoodle";
import MinimalArtGallery from "./MinimalArtGallery";

const ideaSteps = [
  ["01 · Spark", "Notice a small friction in how people read or share the news."],
  ["02 · Sketch", "Draw screens, states, and the one gesture that matters."],
  ["03 · Pitch", "Enter the I-Innovate challenge, among 300+ ideas."],
  ["04 · Ship", "Prototype, measure, and take the promising idea to production."],
];

export default function MinimalPortfolio() {
  const hasLinkedIn = !profile.linkedin.includes("your-handle");
  const hasGitHub = !profile.github.includes("your-handle");

  return (
    <main className="minimal-site" id="top">
      <header className="minimal-header">
        <a className="minimal-wordmark" href="#top">Anshika <span>✳</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">work</a>
          <a href="#ideas">ideas</a>
          <a href="#experiments">experiments</a>
          <a href="#about">about</a>
          <a href="#art">art</a>
          <a href="#contact">say hello</a>
        </nav>
      </header>

      <section className="minimal-hero" aria-labelledby="intro-title">
        <div className="minimal-hero-copy">
          <p className="minimal-kicker">engineer · thinker · creator · explorer</p>
          <h1 id="intro-title">Hi, I’m <span>{profile.name}</span></h1>
          <p className="minimal-role">{profile.role}, with a sketchbook nearby.</p>
          <p className="minimal-lede">{profile.pitch}</p>
          <p className="minimal-intro">{profile.intro}</p>
          <div className="minimal-links">
            <a href="#demo">try Clip &amp; Share <span>↘</span></a>
            <a href={profile.resume} download>resume <span>↗</span></a>
          </div>
        </div>
        <GirlCaricature />
        <span className="minimal-scribble" aria-hidden="true">drawn with curiosity ↗</span>
      </section>

      <section className="minimal-section minimal-work" id="work">
        <div className="minimal-section-heading">
          <p className="minimal-kicker">things I helped ship</p>
          <h2>Work, out in the world.</h2>
        </div>
        <div className="minimal-project-list">
          {projects.map((project, index) => (
            <article className="minimal-project" key={project.title}>
              <span className="minimal-index">0{index + 1}</span>
              <div>
                <h3>{project.title}</h3>
                <ul className="minimal-project-details">
                  {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <p className="minimal-tags">{project.stack.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="minimal-section minimal-clip">
        <p className="minimal-kicker">a little idea that made it · top 1% in I-Innovate</p>
        <ClipShare />
      </div>

      <section className="minimal-section minimal-ideas" id="ideas">
        <CrayonCreature className="minimal-side-creature" variant="blue" label="A little blue crayon creature" />
        <div className="minimal-section-heading">
          <p className="minimal-kicker">how I get from hmm to shipped</p>
          <h2>Idea Lab</h2>
          <p>Top 1% of 300+ entries. Two ideas reached production: Clip &amp; Share and Interactive &amp; Gamified News Consumption.</p>
        </div>
        <ol className="minimal-steps">
          {ideaSteps.map(([title, text]) => <li key={title}><span>{title}</span><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="minimal-section minimal-experiments" id="experiments">
        <div className="minimal-section-heading">
          <p className="minimal-kicker">curious things in progress</p>
          <h2>Experiments &amp; POCs</h2>
          <p>Small proofs, useful questions, and things I learned along the way.</p>
        </div>
        <div className="minimal-poc-list">
          {pocs.map((poc, index) => (
            <article className="minimal-poc" key={poc.slug}>
              <span className="minimal-index">0{index + 1} · {poc.status}</span>
              <div>
                <h3>{poc.title}</h3>
                <p>{poc.summary}</p>
                <p><span className="minimal-label">The hunch · </span>{poc.hypothesis}</p>
                <p className="minimal-impact">{poc.learnings}</p>
                <p className="minimal-tags">{poc.stack.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="minimal-section minimal-about" id="about">
        <div className="minimal-section-heading">
          <p className="minimal-kicker">same girl, different ideas</p>
          <h2>Code by day, colour whenever.</h2>
        </div>
        <div className="minimal-about-copy">
          <p>I build for millions, ask too many questions, and paint in my spare time. Drawing and painting taught me composition, colour and restraint; I bring all three into the interfaces I make.</p>
          <p>Curious, creative, analytical, a little chaotic, always learning.</p>
          <p className="minimal-tags">React · Next.js · Node.js · TypeScript · APIs · a little paint on my hands</p>
        </div>
        <CrayonCreature className="minimal-about-creature" variant="green" label="A tiny green crayon creature" />
      </section>

      <MinimalArtGallery />

      <section className="minimal-section minimal-doodle-section" id="doodle">
        <div className="minimal-section-heading">
          <p className="minimal-kicker">your turn</p>
          <h2>Leave me a tiny doodle.</h2>
          <p>Pick a crayon and add a little ink to the page.</p>
        </div>
        <MinimalDoodle />
      </section>

      <footer className="minimal-footer minimal-section" id="contact">
        <div>
          <p className="minimal-kicker">that’s my little corner</p>
          <h2>Have an idea? <a href={`mailto:${profile.email}`}>Let’s talk.</a></h2>
          <a className="minimal-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="minimal-location">{profile.location}</p>
          <div className="minimal-links">
            {hasLinkedIn && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            {hasGitHub && <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            <a href={profile.resume} download>Resume ↗</a>
          </div>
        </div>
        <CrayonCreature className="minimal-footer-creature" variant="coral" label="A tiny creature waving goodbye" />
        <span className="minimal-copyright">made with curiosity · {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
