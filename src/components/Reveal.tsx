import type { ReactNode } from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end">
      <h2 className="font-display text-[2.75rem] font-semibold leading-none tracking-[-0.05em] sm:text-6xl lg:text-7xl">{children}</h2>
      {note && <p className="max-w-xs text-pretty text-muted md:text-right">{note}</p>}
    </Reveal>
  );
}
