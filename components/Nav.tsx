import { profile } from "@/data/profile";

export const chapters = [
  ["Hello", "#top"],
  ["Clip & Share", "#demo"],
  ["Work", "#work"],
  ["Idea Lab", "#ideas"],
  ["POCs", "#pocs"],
  ["Gallery", "#art"],
  ["Contact", "#contact"],
] as const;

type NavProps = {
  activePage: number;
  onNavigate: (page: number) => void;
};

export default function Nav({ activePage, onNavigate }: NavProps) {
  return (
    <nav className="sketchbook-nav">
      <a href="#top" onClick={(event) => { event.preventDefault(); onNavigate(0); }} className="shrink-0 font-display text-xl sm:text-2xl">
        {profile.name.split(" ")[0]}
      </a>
      <ul className="flex min-w-0 gap-1 overflow-x-auto text-xs sm:gap-2 sm:text-sm">
        {chapters.map(([label, href], index) => (
          <li key={href} className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(index)}
              aria-current={activePage === index ? "page" : undefined}
              className="chapter-tab"
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
