import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { jobs, t } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { IconArrow, IconBack } from "../components/icons";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = jobs.findIndex((j) => j.slug === params.slug);
    if (index === -1) throw notFound();
    return { job: jobs[index], next: jobs[(index + 1) % jobs.length] };
  },
  component: JobPage,
});

function JobPage() {
  const { job, next } = Route.useLoaderData();
  const { tr, lang } = usePrefs();

  return (
    <article className="wrap min-h-svh pb-24 pt-28 sm:pt-32">
      <Link to="/" hash="work" className="group inline-flex h-11 items-center gap-2 text-muted transition-colors hover:text-foreground">
        <IconBack width={18} height={18} className="transition-transform group-hover:-translate-x-1" />
        {tr(t.work.back)}
      </Link>

      <motion.div key={job.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <header className="mt-10 border-b border-separator pb-12 sm:mt-16 sm:pb-16">
          <h1
            className="w-fit font-display text-[clamp(2.75rem,min(11vw,18svh),9rem)] font-medium leading-[0.94] tracking-[-0.06em]"
            style={{ viewTransitionName: `job-${job.slug}` }}
          >
            {job.company}
          </h1>
          <p className="mt-6 text-lg text-muted sm:text-xl">
            {tr(job.role)}, {tr(job.period)}
          </p>
        </header>

        <div className="grid gap-x-16 gap-y-12 pt-12 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <p className="max-w-md text-pretty font-display text-2xl font-medium leading-snug tracking-[-0.025em]">{tr(job.summary)}</p>
            <h2 className="mt-10 text-sm text-muted">Stack</h2>
            <p className="mt-2 max-w-md leading-relaxed">{job.stack.join(", ")}</p>
          </div>
          <ul className="border-b border-separator">
            {job.highlights[lang].map((h) => (
              <li key={h} className="border-t border-separator py-6 text-pretty text-lg leading-relaxed">
                {h}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <Link
        to="/work/$slug"
        params={{ slug: next.slug }}
        className="group mt-20 flex items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-7 transition-colors hover:bg-surface-secondary sm:p-10"
      >
        <span>
          <span className="block text-sm text-muted">{tr(t.work.next)}</span>
          <span className="mt-1 block font-display text-2xl font-medium tracking-[-0.03em] sm:text-4xl">{next.company}</span>
        </span>
        <IconArrow width={28} height={28} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
