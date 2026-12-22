import { useRef } from "react";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { Link } from "@tanstack/react-router";
import { profile, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { useScene } from "../lib/scene";
import { HowItWorks } from "./HowItWorks";
import { ChapterTitle, Light } from "./Light";
import { Orb } from "./Orb";

const EASE = [0.22, 1, 0.36, 1] as const;

function Bouncy({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block whitespace-nowrap" aria-hidden>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "35%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.03, duration: 0.7, ease: EASE }}
          whileHover={{ y: -14, rotate: i % 2 ? 6 : -6, transition: { type: "spring", stiffness: 400, damping: 8 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const pill = "inline-flex h-12 items-center whitespace-nowrap rounded-full px-6 text-[0.95rem] font-medium transition-colors";

function Intro() {
  const { tr } = usePrefs();
  return (
    <div className="wrap flex flex-col items-center pt-24 text-center sm:pt-28">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-muted sm:text-lg">
        {tr(t.hero.role)}
      </motion.p>
      <h1
        aria-label="Vinícius Nogueira"
        className="mt-3 font-display text-[clamp(3.5rem,min(17.5vw,12svh),8rem)] font-semibold leading-[0.92] tracking-[-0.06em] lg:text-[min(10vw,18svh,10rem)]"
      >
        <Bouncy text="Vinícius" delay={0.1} /> <Bouncy text="Nogueira" delay={0.2} />
      </h1>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: EASE }}>
        <p className="mx-auto mt-5 max-w-2xl text-pretty leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{tr(t.hero.tagline)}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className={`${pill} bg-accent text-accent-foreground hover:bg-foreground/85`}
            {...moodProps("happy")}
          >
            {tr(t.hero.cta)}
          </a>
          <Link to="/" hash="projects" className={`${pill} border border-border hover:bg-surface-secondary`} {...moodProps("wink")}>
            {tr(t.hero.cv)}
          </Link>
          <HowItWorks id="letters" />
        </div>
      </motion.div>
    </div>
  );
}

const orbBox = "absolute left-0 top-0 w-[min(92vw,42rem)] -translate-x-1/2 -translate-y-1/2";

/**
 * The opening scene. The orb waits on the horizon, and scrolling turns it into the
 * source of light of the first chapter: "a noite brilhará como o dia" (Salmos 139:12).
 */
export function Hero() {
  const { tr } = usePrefs();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useScene(ref);

  const introOpacity = useTransform(p, [0, 0.2], [1, 0]);
  const introY = useTransform(p, [0, 0.2], [0, -80]);
  const introVisibility = useTransform(p, (v) => (v > 0.22 ? "hidden" : "visible"));
  const sourceY = useTransform(p, [0, 0.5], ["0svh", "-14svh"]);
  const lightOpacity = useTransform(p, [0.06, 0.16], [0, 1]);
  const titleOpacity = useTransform(p, [0.36, 0.52], [0, 1]);
  const titleY = useTransform(p, [0.36, 0.56], [60, 0]);

  if (reduce) {
    return (
      <>
        <section className="overflow-hidden">
          <Intro />
          <div className="relative mx-auto mt-4 w-[min(80vw,26rem)]">
            <Orb />
            <HowItWorks id="orb" className="absolute right-[8%] top-[10%]" />
          </div>
        </section>
        <section className="light-blue dark relative min-h-svh [--light-size:min(290vw,155svh)] overflow-hidden bg-(--deep) px-5 pt-32 text-white">
          <div className="absolute left-1/2 top-3/4">
            <Light />
          </div>
          <div className="relative">
            <ChapterTitle label={tr(t.statement.label)}>{tr(t.statement.title)}</ChapterTitle>
          </div>
          <div className="grain" />
        </section>
      </>
    );
  }

  return (
    <section ref={ref} className="light-blue relative h-[260svh] [--light-size:min(290vw,155svh)]">
      <div className="sticky top-0 h-svh min-h-[35rem] overflow-hidden">
        <motion.div data-scene style={{ y: sourceY }} className="absolute left-1/2 top-[max(86svh,43rem)]">
          <motion.div data-scene style={{ opacity: lightOpacity }}>
            <Light progress={p} from={0.06} to={0.62} />
          </motion.div>
          <div className={orbBox}>
            <motion.div initial={{ y: "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.4, delay: 0.2, ease: EASE }}>
              <Orb />
            </motion.div>
            <HowItWorks id="orb" className="absolute right-[8%] top-[10%]" />
          </div>
        </motion.div>

        <div className="grain" />

        <motion.div data-scene style={{ opacity: introOpacity, y: introY, visibility: introVisibility }} className="relative">
          <Intro />
        </motion.div>

        <motion.div data-scene style={{ opacity: titleOpacity, y: titleY }} className="pointer-events-none absolute inset-x-0 top-[15svh] px-5 text-white">
          <ChapterTitle label={tr(t.statement.label)}>{tr(t.statement.title)}</ChapterTitle>
        </motion.div>
      </div>
    </section>
  );
}
