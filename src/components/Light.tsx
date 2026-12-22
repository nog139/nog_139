import { motion, motionValue, transform, useTransform, type MotionValue } from "motion/react";

/** Outer rings are drawn first and travel farther, so growing reads as a ripple. */
const rings = [
  { size: 2.4, tone: "light-ring-3" },
  { size: 1.8, tone: "light-ring-2" },
  { size: 1.36, tone: "light-ring-1" },
  { size: 1, tone: "light-core" },
];

const still = motionValue(1);

type Range = { progress?: MotionValue<number>; from?: number; to?: number };

function Ring({ size, tone, progress = still, from = 0, to = 1 }: Range & { size: number; tone: string }) {
  // All rings start at the same size. The bigger ones have a longer way to go.
  // A function, not a range: the browser's own scroll animations refuse ranges outside 0 to 1.
  const scale = useTransform(progress, (v) => transform(v, [from, to, to + 1], [0.5 / size, 1, 1.25]));
  return (
    <div className="absolute left-0 top-0 aspect-square -translate-x-1/2 -translate-y-1/2" style={{ width: `calc(var(--light-size) * ${size})` }}>
      <motion.div data-scene className={`size-full rounded-full ${tone}`} style={{ scale }} />
    </div>
  );
}

/** Concentric circles of light around a point. Place it where the subject is. `count` keeps the inner ones only. */
export function Light({ count = rings.length, ...range }: Range & { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute left-0 top-0">
      {rings.slice(-count).map((r) => (
        <Ring key={r.tone} {...r} {...range} />
      ))}
    </div>
  );
}

/** Small label over a large title: how every chapter opens. */
export function ChapterTitle({ label, children, as: Tag = "h2" }: { label: string; children: string; as?: "h2" | "p" }) {
  return (
    <div className="text-center">
      <p className="mx-auto max-w-xl text-balance text-lg font-semibold leading-snug tracking-[-0.02em] sm:text-[1.75rem]">{label}</p>
      <Tag className="mt-2 text-balance font-display text-[clamp(3.25rem,min(8.6vw,15svh),8rem)] font-semibold leading-[0.98] tracking-[-0.055em]">{children}</Tag>
    </div>
  );
}
