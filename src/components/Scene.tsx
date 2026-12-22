import { useRef, type ComponentType, type ReactNode } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import type { Lang } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { useScene } from "../lib/scene";
import { ChapterTitle, Light } from "./Light";

type Text = Record<Lang, string>;
export type SceneStep = { title: Text; text: Text };
export type SubjectProps = { progress: MotionValue<number> };

/** Where each of the three captions starts and ends, as progress of the scene. */
const beats = [0, 0.34, 0.66, 1];

function Caption({ progress, step, index }: SubjectProps & { step: SceneStep; index: number }) {
  const [start, end] = [beats[index], beats[index + 1]];
  const last = end === 1;
  // The old caption is gone before the new one comes in.
  const range = [start, start + 0.05, end - 0.05, end];
  const opacity = useTransform(progress, range, [index ? 0 : 1, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, range, [index ? 24 : 0, 0, 0, last ? 0 : -24]);
  return (
    <motion.div data-scene style={{ opacity, y }} className="col-start-1 row-start-1">
      <CaptionText {...step} />
    </motion.div>
  );
}

function CaptionText({ title, text }: SceneStep) {
  const { tr } = usePrefs();
  return (
    <>
      <h3 className="font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">{tr(title)}</h3>
      <p className="mx-auto mt-1.5 max-w-lg text-balance text-[1.2rem] font-semibold leading-snug tracking-[-0.015em]">{tr(text)}</p>
    </>
  );
}

/** White pill used at the foot of a scene. */
export const sceneLink =
  "inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-white/85";

type SceneProps = {
  id?: string;
  /** Color class of the light, such as "light-violet". */
  color: string;
  label: Text;
  title: Text;
  steps: SceneStep[];
  /** What moves with the scroll, in front of the light. Decorative. */
  subject: ComponentType<SubjectProps>;
  /** The same subject, still, for people who ask for less motion. */
  still: ReactNode;
  foot: ReactNode;
};

/** A project told in one screen: title, subject against the light and three captions. */
export function Scene({ id, color, label, title, steps, subject: Subject, still, foot }: SceneProps) {
  const { tr } = usePrefs();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useScene(ref);
  const heading = <ChapterTitle label={tr(label)}>{tr(title)}</ChapterTitle>;

  if (reduce) {
    return (
      <section id={id} className={`${color} dark overflow-hidden bg-(--ring-2) px-5 py-24 text-white`}>
        {heading}
        <div className="relative my-12" aria-hidden>
          {still}
        </div>
        <div className="wrap mb-12 grid gap-10 text-center md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title.en}>
              <CaptionText {...s} />
            </div>
          ))}
        </div>
        <div className="flex justify-center">{foot}</div>
      </section>
    );
  }

  return (
    <section id={id} ref={ref} className={`${color} dark relative h-[300svh] bg-(--deep) text-white [--light-size:min(210vw,130svh)]`}>
      <div className="sticky top-0 flex h-svh min-h-[36rem] flex-col items-center overflow-hidden px-5 pb-8 pt-20 sm:pb-10">
        <div className="relative z-10 w-full">{heading}</div>
        <div className="relative my-6 min-h-0 w-full grow sm:my-8" aria-hidden>
          <div className="absolute left-1/2 top-1/2">
            <Light progress={p} from={-0.5} to={0.68} />
          </div>
          <Subject progress={p} />
        </div>
        <div className="grain" />
        <div className="relative grid w-full text-center">
          {steps.map((s, i) => (
            <Caption key={s.title.en} progress={p} step={s} index={i} />
          ))}
        </div>
        <div className="relative mt-5 flex w-full justify-center">{foot}</div>
      </div>
    </section>
  );
}
