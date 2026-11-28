import SectionTitle from "./SectionTitle";

// This one really is a sequence, so the numbering carries meaning.
// TODO: rewrite each step in your own words and add notebook photos to /public/ideas.
const steps = [
  ["Spark", "Notice a small friction in how people read or share the news."],
  ["Sketch", "Draw it on paper first: screens, states, the one gesture that matters."],
  ["Pitch", "Enter it in I-Innovate, a corporate challenge with 300+ entries."],
  ["Ship", "Build the prototype, measure it, and take it to production."],
];

export default function IdeaLab() {
  return (
    <section id="ideas" className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle
        title="Idea Lab"
        note="Top 1% of 300+ entries in I-Innovate. Two of my ideas, Clip & Share and Interactive & Gamified News Consumption, reached production."
      />
      <ol className="grid gap-6 md:grid-cols-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="sheet p-5">
            <span className="font-display text-5xl text-paint">{i + 1}</span>
            <h3 className="mt-1 text-xl font-semibold">{title}</h3>
            <p className="mt-1 text-[15px] text-ink/80">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
