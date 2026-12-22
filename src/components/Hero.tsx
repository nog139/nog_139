import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { profile, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { Orb } from "./Orb";

const EASE = [0.22, 1, 0.36, 1] as const;

function Bouncy({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block" aria-hidden>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "35%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + i * 0.03, duration: 0.7, ease: EASE }}
          whileHover={{ y: -10, transition: { type: "spring", stiffness: 400, damping: 10 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const pill = "inline-flex h-12 items-center whitespace-nowrap rounded-full px-6 text-[0.95rem] font-medium transition-colors";

export function Hero() {
  const { tr } = usePrefs();

  return (
    <section className="wrap flex min-h-svh flex-col pt-24 sm:pt-28">
      <div className="grid grow content-center items-center gap-8 pb-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-5 text-lg text-muted"
          >
            {tr(t.hero.role)}
          </motion.p>

          <h1 aria-label="Vinícius Nogueira" className="font-display text-[clamp(3.25rem,16vw,6rem)] font-medium leading-[0.94] tracking-[-0.055em] lg:text-[clamp(5.5rem,9vw,8.5rem)]">
            <Bouncy text="Vinícius" delay={0.1} />
            <Bouncy text="Nogueira" delay={0.2} />
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: EASE }}>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{tr(t.hero.tagline)}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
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
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="order-first -ml-6 w-48 sm:w-60 lg:order-last lg:ml-auto lg:w-full lg:max-w-[27rem]"
        >
          <Orb />
        </motion.div>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-separator py-7 lg:grid-cols-4">
        {t.hero.facts.map((f) => (
          <div key={f.label.en}>
            <dt className="text-sm text-muted">{tr(f.label)}</dt>
            <dd className="mt-1">{tr(f.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
