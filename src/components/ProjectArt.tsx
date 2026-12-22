import type { ReactNode } from "react";
import type { ProjectId } from "../lib/content";

/**
 * Small abstract drawings, one per project. They use the theme's own colors,
 * so they follow light and dark. Decorative: hidden from screen readers.
 */
const line = { fill: "none", stroke: "var(--border)", strokeWidth: 1.5 } as const;
const soft = "color-mix(in oklab, var(--foreground) 12%, transparent)";
const mid = "color-mix(in oklab, var(--foreground) 30%, transparent)";

const spectrum = (
  <>
    <stop offset="0" stopColor="oklch(0.74 0.19 20)" />
    <stop offset="0.28" stopColor="oklch(0.84 0.16 90)" />
    <stop offset="0.52" stopColor="oklch(0.78 0.17 165)" />
    <stop offset="0.76" stopColor="oklch(0.68 0.19 260)" />
    <stop offset="1" stopColor="oklch(0.74 0.2 330)" />
  </>
);

/** The two sides of O Cofre's card. */
export function CardFront() {
  return (
    <svg viewBox="0 0 150 240" className="size-full" aria-hidden>
      <defs>
        <linearGradient id="card-foil" x1="0" y1="0" x2="1" y2="1">
          {spectrum}
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="148" height="238" rx="14" fill="#1b1a21" stroke="#4a4754" strokeWidth="1.5" />
      <rect x="12" y="12" width="126" height="34" rx="6" fill="#f4f4f3" />
      <rect x="21" y="22" width="52" height="5" rx="2.5" fill="#18181b" />
      <rect x="21" y="32" width="34" height="4" rx="2" fill="#8b8a92" />
      <rect x="112" y="20" width="17" height="18" rx="4" fill="#18181b" />
      <rect x="12" y="56" width="126" height="172" rx="9" fill="url(#card-foil)" />
      <rect x="21" y="66" width="108" height="98" rx="6" fill="#fff" fillOpacity="0.3" />
      <path d="M75 78 L82 108 L112 115 L82 122 L75 152 L68 122 L38 115 L68 108 Z" fill="#fff" />
      <rect x="21" y="176" width="70" height="7" rx="3.5" fill="#fff" fillOpacity="0.85" />
      <rect x="21" y="192" width="108" height="4" rx="2" fill="#fff" fillOpacity="0.6" />
      <rect x="21" y="203" width="88" height="4" rx="2" fill="#fff" fillOpacity="0.6" />
    </svg>
  );
}

export function CardBack() {
  return (
    <svg viewBox="0 0 150 240" className="size-full" aria-hidden>
      <rect x="1" y="1" width="148" height="238" rx="14" fill="#1b1a21" stroke="#4a4754" strokeWidth="1.5" />
      <rect x="12" y="12" width="126" height="216" rx="9" fill="#27242f" stroke="#3c3947" strokeWidth="1.5" />
      <g fill="none" stroke="#5a5568" strokeWidth="1.5">
        <circle cx="75" cy="120" r="42" />
        <circle cx="75" cy="120" r="30" />
        <path d="M75 78 V90 M75 150 V162 M33 120 H45 M105 120 H117" strokeLinecap="round" />
      </g>
      <path d="M75 106 L79 116 L89 120 L79 124 L75 134 L71 124 L61 120 L71 116 Z" fill="#a49fb3" />
    </svg>
  );
}

const art: Record<ProjectId, ReactNode> = {
  realtime: (
    <>
      {[64, 107, 150, 193, 236].map((y, i) => {
        const d = `M112 150 C 210 150, 230 ${y}, 372 ${y}`;
        return (
          <g key={y}>
            <path d={d} {...line} />
            <path d={d} fill="none" stroke="var(--foreground)" strokeWidth="1.5" strokeLinecap="round" className="art-flow" style={{ animationDelay: `${i * -0.9}s` }} />
            <rect x="372" y={y - 12} width="44" height="24" rx="7" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <circle cx="394" cy={y} r="3" fill={mid} />
          </g>
        );
      })}
      <rect x="60" y="122" width="56" height="56" rx="16" fill="var(--accent)" />
      <path d="M78 144 H98 M78 156 H98" stroke="var(--accent-foreground)" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bingobet: (
    <>
      {Array.from({ length: 25 }, (_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const on = row === col;
        const some = [3, 9, 10, 16, 22].includes(i);
        return (
          <circle
            key={i}
            cx={148 + col * 46}
            cy={58 + row * 46}
            r="17"
            fill={on ? "var(--accent)" : some ? soft : "var(--surface)"}
            stroke={on ? "var(--accent)" : "var(--border)"}
            strokeWidth="1.5"
          />
        );
      })}
    </>
  ),
};

export function ProjectArt({ id, className }: { id: ProjectId; className?: string }) {
  return (
    <svg viewBox="0 0 480 300" className={className} aria-hidden>
      {art[id]}
    </svg>
  );
}
