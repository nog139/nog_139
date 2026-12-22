import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { jobs, profile, psalm, skills, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { useArrival } from "../lib/scene";
import { ChapterTitle, Light } from "./Light";
import { Orb } from "./Orb";
import { openPsalm } from "./Psalm139";
import { Reveal, SectionTitle } from "./Reveal";
import { IconArrow } from "./icons";

const section = "wrap scroll-mt-16 py-24 sm:py-36";

export function Experience() {
  const { tr } = usePrefs();

  return (
    <section id="work" className={section}>
      <SectionTitle>{tr(t.work.title)}</SectionTitle>

      <ul className="border-b border-separator">
        {jobs.map((job) => (
          <li key={job.slug} className="border-t border-separator">
            <Reveal>
              <Link
                to="/work/$slug"
                params={{ slug: job.slug }}
                className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-3 py-8 lg:grid-cols-[13rem_1fr_1.2fr_auto] lg:py-10"
              >
                <span className="col-span-2 text-muted lg:col-span-1 lg:pt-1.5">{tr(job.period)}</span>
                <span>
                  <span className="block w-fit font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl" style={{ viewTransitionName: `job-${job.slug}` }}>
                    {job.company}
                  </span>
                  <span className="mt-1 block text-muted">{tr(job.role)}</span>
                </span>
                <span className="order-last col-span-2 max-w-lg text-pretty leading-relaxed text-muted transition-colors group-hover:text-foreground lg:order-none lg:col-span-1 lg:pt-1.5">
                  {tr(job.summary)}
                </span>
                <span className="grid size-11 place-items-center rounded-full border border-border transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <IconArrow width={18} height={18} aria-hidden />
                  <span className="sr-only">{tr(t.work.details)}</span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-separator py-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-2 leading-relaxed">{children}</dd>
    </div>
  );
}

export function About() {
  const { tr, lang } = usePrefs();

  return (
    <section id="about" className={section}>
      <SectionTitle>{tr(t.about.title)}</SectionTitle>

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
        <Reveal>
          <p className="max-w-2xl text-pretty font-display text-2xl font-medium leading-snug tracking-[-0.025em] sm:text-3xl sm:leading-snug">
            {tr(t.about.lead)}
          </p>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{tr(t.about.body)}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="border-b border-separator">
            <Fact label={tr(t.about.education)}>
              {t.about.schools.map((s) => (
                <span key={s.name} className="mb-3 block last:mb-0">
                  {s.name}
                  <span className="block text-muted">{tr(s.course)}</span>
                </span>
              ))}
            </Fact>
            <Fact label={tr(t.about.languagesLabel)}>{tr(t.about.languages)}</Fact>
            <Fact label={tr(t.about.softLabel)}>{t.about.soft[lang].join(", ")}</Fact>
          </dl>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-x-8 gap-y-10 border-t border-separator pt-10 grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <Reveal key={group.label.en}>
            <h3 className="text-sm text-muted">{tr(group.label)}</h3>
            <ul className="mt-4 space-y-1.5 text-lg">
              {group.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { tr } = usePrefs();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const pill = "inline-flex h-12 items-center gap-2 rounded-full px-6 text-[0.95rem] font-medium transition-colors";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const arrival = useArrival(ref);
  const rise = useTransform(arrival, [0.35, 1], ["45%", "0%"]);

  return (
    <section id="contact" ref={ref} className="light-green dark relative [--light-size:max(200svh,96rem)] flex min-h-[max(112svh,52rem)] flex-col overflow-hidden bg-(--deep) text-white">
      <motion.div data-scene style={{ y: reduce ? undefined : rise }} className="absolute inset-x-0 bottom-[min(20vw,9rem)] h-0">
        <div className="absolute left-1/2 top-0">
          <Light count={3} progress={reduce ? undefined : arrival} from={0.2} to={1} />
        </div>
        <Orb className="absolute left-1/2 top-0 w-[min(100vw,44rem)] -translate-x-1/2 -translate-y-1/2" />
      </motion.div>
      <div className="grain" />

      <div className="relative px-5 pt-[16svh] text-center">
        <Reveal>
          <ChapterTitle label={tr(t.nav.contact)}>{tr(t.contact.title)}</ChapterTitle>
          <p className="mx-auto mt-6 max-w-xl text-balance text-[1.2rem] font-semibold leading-snug tracking-[-0.015em]">{tr(t.contact.body)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className={`${pill} bg-white text-black hover:bg-white/85`} {...moodProps("happy")}>
              {profile.email}
            </a>
            <button type="button" onClick={copy} className={`${pill} bg-black/35 hover:bg-black/50`} {...moodProps("wink")}>
              <span aria-live="polite">{copied ? tr(t.contact.copied) : tr(t.contact.copy)}</span>
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${pill} bg-black/35 hover:bg-black/50`}>
              LinkedIn
              <IconArrow width={16} height={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const mark = "block font-display text-[clamp(9rem,34vw,30rem)] font-semibold leading-[0.8] tracking-[-0.07em]";

/** The page ends as it began: light comes up over the 139, which opens the psalm. */
export function Footer() {
  const { tr } = usePrefs();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const arrival = useArrival(ref);
  const clipPath = useTransform(arrival, [0.35, 1], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <footer ref={ref} className="overflow-hidden">
      <div className="wrap flex flex-col justify-between gap-3 py-8 text-sm text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p>{tr(t.footer.made)}</p>
      </div>
      <button
        type="button"
        onClick={openPsalm}
        aria-label={tr(psalm.ref)}
        title={tr(psalm.hint)}
        className="relative mx-auto mt-6 block pb-6 outline-offset-4 transition-transform duration-700 hover:-translate-y-2"
      >
        <span className={`${mark} text-foreground/10`}>139</span>
        <motion.span data-scene aria-hidden className={`${mark} fx-text absolute inset-x-0 top-0`} style={{ clipPath: reduce ? undefined : clipPath }}>
          139
        </motion.span>
      </button>
    </footer>
  );
}
