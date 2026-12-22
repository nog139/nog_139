import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { jobs, profile, projects, psalm, skills, t, type Project } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { ProjectArt } from "./ProjectArt";
import { openPsalm } from "./Psalm139";
import { Reveal, SectionTitle } from "./Reveal";
import { IconArrow } from "./icons";

const section = "wrap scroll-mt-16 py-20 sm:py-28";

function ProjectText({ project, featured }: { project: Project; featured?: boolean }) {
  const { tr } = usePrefs();
  return (
    <>
      <p className="text-sm text-muted">{tr(project.tag)}</p>
      <h3 className={`mt-2 font-display font-medium tracking-[-0.035em] ${featured ? "text-4xl sm:text-6xl" : "text-2xl"}`}>{project.title}</h3>
      <p className={`mt-3 text-pretty leading-relaxed text-muted ${featured ? "max-w-md text-lg" : ""}`}>{tr(project.description)}</p>
      {project.stack && <p className="mt-5 text-sm">{project.stack.join(", ")}</p>}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-border px-5 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          {...moodProps("happy")}
        >
          {tr(t.projects.visit)} {new URL(project.url).hostname}
          <IconArrow width={16} height={16} />
        </a>
      )}
    </>
  );
}

const frame = "group h-full overflow-hidden rounded-3xl border border-border bg-surface";

export function Projects() {
  const { tr } = usePrefs();
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className={section}>
      <SectionTitle note={tr(t.projects.note)}>{tr(t.projects.title)}</SectionTitle>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
        <Reveal className="md:col-span-2 lg:col-span-6">
          <article className={`${frame} grid lg:grid-cols-2`}>
            <div className="flex flex-col items-start justify-end p-7 sm:p-10 lg:p-12">
              <ProjectText project={featured} featured />
            </div>
            <div className="order-first bg-surface-secondary lg:order-last">
              <ProjectArt id={featured.id} className="mx-auto w-full max-w-xl lg:h-full lg:min-h-[30rem]" />
            </div>
          </article>
        </Reveal>

        {rest.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06} className={i < 2 ? "lg:col-span-3" : i === rest.length - 1 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"}>
            <article className={`${frame} flex flex-col`}>
              <div className="bg-surface-secondary">
                <ProjectArt id={p.id} className={`mx-auto w-full ${i < 2 ? "h-64 sm:h-72" : "h-56"}`} />
              </div>
              <div className="grow p-6 sm:p-8">
                <ProjectText project={p} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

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
                  <span className="block font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{job.company}</span>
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

          <dl className="mt-12 grid grid-cols-3 gap-6">
            {t.about.stats.map((s) => (
              <div key={s.label.en} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm leading-snug text-muted">{tr(s.label)}</dt>
                <dd className="font-display text-5xl font-medium tracking-[-0.05em] sm:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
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

  const pill = "inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors hover:bg-accent hover:text-accent-foreground";

  return (
    <section id="contact" className={`${section} sm:py-40`}>
      <Reveal>
        <h2 className="font-display text-[clamp(2.75rem,10vw,8rem)] font-medium leading-[0.96] tracking-[-0.055em]">{tr(t.contact.title)}</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted">{tr(t.contact.body)}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block font-display text-[clamp(1.35rem,5vw,2.5rem)] font-medium tracking-[-0.03em] underline decoration-border decoration-2 underline-offset-8 transition-colors hover:decoration-foreground"
              {...moodProps("happy")}
            >
              {profile.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={copy} className={pill} {...moodProps("wink")}>
              <span aria-live="polite">{copied ? tr(t.contact.copied) : tr(t.contact.copy)}</span>
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={pill}>
              LinkedIn
              <IconArrow width={16} height={16} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { tr } = usePrefs();
  return (
    <footer className="overflow-hidden border-t border-separator">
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
        className="group mx-auto -mb-[0.2em] block font-display text-[clamp(9rem,34vw,30rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-foreground/[0.06] outline-none transition-colors duration-700 hover:text-foreground/[0.14] focus-visible:text-foreground/25"
      >
        139
      </button>
    </footer>
  );
}
