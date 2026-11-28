type CrayonCreatureProps = {
  className?: string;
  variant?: "coral" | "blue" | "green";
  label?: string;
};

const colors = {
  coral: { body: "#f47b68", shadow: "#c84f45", cheek: "#f5b653" },
  blue: { body: "#77b8d1", shadow: "#3f819e", cheek: "#f5b653" },
  green: { body: "#91bd79", shadow: "#5f8e52", cheek: "#f47b68" },
};

export default function CrayonCreature({ className, variant = "coral", label = "A tiny crayon creature" }: CrayonCreatureProps) {
  const color = colors[variant];
  const filterId = `crayon-${variant}`;

  return (
    <svg className={className} viewBox="0 0 180 190" role="img" aria-label={label} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={filterId} x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" seed="8" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.8" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`} stroke="#302b34" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M54 48c8-19 29-28 48-21 17 6 26 21 26 40 14 7 23 23 20 41-2 14-10 23-20 29-1 22-15 36-34 35-13-1-21-8-26-18-11 4-24 1-31-8-7-9-7-20-1-30-13-8-19-23-14-37 4-12 14-20 27-22-2-4-1-6 5-9Z" fill={color.body} />
        <path d="M44 84c-12-7-20-4-25 4m115 12c15-7 25-3 30 7M68 161c-1 13-8 20-17 23m55-17c6 10 15 14 24 13" />
        <path d="M58 61c9-14 24-21 38-18" stroke={color.shadow} strokeWidth="3" />
        <path d="M55 130c12 7 22 8 34 6m16-1c9-2 16-6 22-13" stroke={color.shadow} strokeWidth="3" />
        <path d="M65 57c-6 7-8 17-6 25" stroke="#ffd777" strokeWidth="4" />
        <ellipse cx="74" cy="91" rx="12" ry="15" fill="#fff9e9" />
        <ellipse cx="111" cy="88" rx="12" ry="15" fill="#fff9e9" />
        <circle cx="77" cy="94" r="4.5" fill="#302b34" stroke="none" />
        <circle cx="108" cy="91" r="4.5" fill="#302b34" stroke="none" />
        <path d="M82 119c9 9 20 8 27-1" />
        <path d="M50 111c-8 1-13 5-15 11m89-14c8 1 13 5 15 11" stroke={color.cheek} strokeWidth="6" />
        <path d="m48 73 7-5m73 69 7 4M63 151l-4 6m63-4 6 5" stroke="#fff3cb" strokeWidth="2.3" />
      </g>
    </svg>
  );
}
