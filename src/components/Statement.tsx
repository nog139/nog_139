import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { t } from "../lib/content";
import { usePrefs } from "../lib/prefs";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function Statement() {
  const { tr } = usePrefs();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = tr(t.statement.text).split(" ");

  return (
    <section className="wrap py-24 sm:py-40">
      <p ref={ref} className="max-w-5xl font-display text-[clamp(2rem,5.4vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.04em]">
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </section>
  );
}
