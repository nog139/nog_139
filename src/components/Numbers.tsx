import { useRef } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { t } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { useScene } from "../lib/scene";
import { Light } from "./Light";

const figure = "block font-display font-semibold leading-[0.8] tracking-[-0.07em]";
const caption = "mt-6 text-2xl font-semibold tracking-[-0.03em] sm:mt-10 sm:text-4xl";

/** One number at a time: it comes from the back and leaves toward the reader. */
function Beat({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const { tr } = usePrefs();
  const stat = t.about.stats[index];
  const last = index === t.about.stats.length - 1;
  const [a, b] = [index / 3, (index + 1) / 3];
  const range = [a, a + 0.08, b - 0.07, b];
  const opacity = useTransform(progress, range, [index ? 0 : 1, 1, 1, last ? 1 : 0]);
  const scale = useTransform(progress, range, [index ? 0.6 : 1, 1, 1.06, last ? 1.06 : 1.7]);
  return (
    <motion.li data-scene style={{ opacity, scale }} className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
      <span className={`${figure} text-[clamp(11rem,min(46vw,52svh),32rem)]`}>{stat.value}</span>
      <span className={`block ${caption}`}>{tr(stat.label)}</span>
    </motion.li>
  );
}

export function Numbers() {
  const { tr } = usePrefs();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useScene(ref);

  if (reduce) {
    return (
      <section aria-label={tr(t.about.numbers)} className="light-orange dark bg-(--ring-1) px-5 py-28 text-white">
        <ul className="wrap grid gap-16 text-center md:grid-cols-3">
          {t.about.stats.map((s) => (
            <li key={s.label.en}>
              <span className={`${figure} text-[10rem]`}>{s.value}</span>
              <span className={`block ${caption}`}>{tr(s.label)}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={tr(t.about.numbers)} className="light-orange dark relative h-[260svh] bg-(--deep) text-white">
      <div className="sticky top-0 h-svh min-h-[30rem] overflow-hidden">
        <div className="absolute left-1/2 top-1/2">
          <Light progress={p} from={-0.35} to={1} />
        </div>
        <div className="grain" />
        <ul>
          {t.about.stats.map((s, i) => (
            <Beat key={s.label.en} progress={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
