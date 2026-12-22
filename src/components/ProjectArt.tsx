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

function Slab({ x, y, rotate, foil, className }: { x: number; y: number; rotate: number; foil?: boolean; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g className={`transition-transform duration-700 ease-out ${className ?? ""}`}>
        <rect x="-70" y="-112" width="140" height="224" rx="13" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
        <rect x="-58" y="-100" width="116" height="32" rx="5" fill={soft} />
        <rect x="-50" y="-91" width="46" height="5" rx="2.5" fill={mid} />
        <rect x="-50" y="-81" width="30" height="4" rx="2" fill={mid} />
        <rect x="-58" y="-58" width="116" height="158" rx="8" fill={foil ? "url(#art-foil)" : soft} />
        <rect x="-49" y="-48" width="98" height="84" rx="5" fill={foil ? "rgb(255 255 255 / 0.28)" : soft} />
        <path d="M0 -36 L6 -12 L30 -6 L6 0 L0 24 L-6 0 L-30 -6 L-6 -12 Z" fill={foil ? "#fff" : mid} />
        <rect x="-49" y="50" width="64" height="6" rx="3" fill={foil ? "rgb(255 255 255 / 0.75)" : mid} />
        <rect x="-49" y="64" width="98" height="4" rx="2" fill={foil ? "rgb(255 255 255 / 0.5)" : soft} />
        <rect x="-49" y="74" width="80" height="4" rx="2" fill={foil ? "rgb(255 255 255 / 0.5)" : soft} />
      </g>
    </g>
  );
}

const art: Record<ProjectId, ReactNode> = {
  cofre: (
    <>
      <defs>
        <linearGradient id="art-foil" x1="0" y1="0" x2="1" y2="1">
          {spectrum}
        </linearGradient>
      </defs>
      <Slab x={148} y={166} rotate={-13} className="group-hover:-translate-x-3" />
      <Slab x={332} y={166} rotate={13} className="group-hover:translate-x-3" />
      <Slab x={240} y={152} rotate={0} foil className="group-hover:-translate-y-2" />
    </>
  ),
  reals: (
    <>
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(60 ${54 + row * 52})`}>
          <rect width="360" height="42" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
          <rect x="16" y="12" width={[78, 64, 90, 70][row]} height="6" rx="3" fill={mid} />
          <rect x="16" y="24" width={[60, 82, 56, 74][row]} height="6" rx="3" fill={soft} />
          {[0, 1, 2].map((col) => {
            const on = row === 1 && col === 0;
            return (
              <g key={col} transform={`translate(${176 + col * 58} 8)`}>
                <rect width="50" height="26" rx="7" fill={on ? "var(--accent)" : soft} />
                <rect x="14" y="10.5" width="22" height="5" rx="2.5" fill={on ? "var(--accent-foreground)" : mid} />
              </g>
            );
          })}
        </g>
      ))}
    </>
  ),
  betgo: (
    <>
      <path
        d="M158 30 h164 a14 14 0 0 1 14 14 v126 a12 12 0 0 0 0 24 v62 a14 14 0 0 1 -14 14 h-164 a14 14 0 0 1 -14 -14 v-62 a12 12 0 0 0 0 -24 v-126 a14 14 0 0 1 14 -14 z"
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(166 ${54 + i * 38})`}>
          <rect width={[72, 88, 64][i]} height="6" rx="3" fill={mid} />
          <rect y="12" width="48" height="5" rx="2.5" fill={soft} />
          <rect x="116" y="-2" width="32" height="20" rx="6" fill={soft} />
        </g>
      ))}
      <path d="M164 182 H316" {...line} strokeDasharray="4 6" />
      <rect x="166" y="212" width="148" height="34" rx="17" fill="var(--accent)" />
      <rect x="212" y="226" width="56" height="6" rx="3" fill="var(--accent-foreground)" />
    </>
  ),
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
  payments: (
    <>
      <path d="M126 150 C 180 60, 300 60, 354 150" {...line} />
      <path d="M126 150 C 180 60, 300 60, 354 150" fill="none" stroke="var(--foreground)" strokeWidth="1.5" strokeLinecap="round" className="art-flow" />
      <path d="M126 150 C 180 240, 300 240, 354 150" {...line} strokeDasharray="4 6" />
      {[104, 376].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="150" r="34" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx={cx} cy="150" r="9" fill={mid} />
        </g>
      ))}
      <rect x="214" y="137" width="52" height="40" rx="10" fill="var(--accent)" />
      <path d="M226 137 v-9 a14 14 0 0 1 28 0 v9" fill="none" stroke="var(--accent)" strokeWidth="5" />
      <circle cx="240" cy="157" r="4.5" fill="var(--accent-foreground)" />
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
