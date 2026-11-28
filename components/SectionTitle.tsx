export default function SectionTitle({ title, note }: { title: string; note?: string }) {
  return (
    <header className="mb-8 max-w-2xl">
      <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
      {note && <p className="mt-2 text-ink/75">{note}</p>}
    </header>
  );
}
