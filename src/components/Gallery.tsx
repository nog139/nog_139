import { projects, t, type Project } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { ProjectArt } from "./ProjectArt";
import { Reveal, SectionTitle } from "./Reveal";

/** The art follows the card's color instead of the page's theme. */
const artColors = {
  "--foreground": "#fff",
  "--accent": "#fff",
  "--accent-foreground": "#111",
  "--surface": "rgb(255 255 255 / 0.12)",
  "--border": "rgb(255 255 255 / 0.34)",
} as React.CSSProperties;

/** Every card has the same light as the scenes, coming from a different corner. */
const source = ["50% 108%", "100% 55%", "0% 88%", "100% 100%"];

function field(hue: number, index: number) {
  const at = source[index % source.length];
  return `radial-gradient(circle at ${at}, oklch(0.62 0.15 ${hue}) 0 30%, oklch(0.51 0.14 ${hue}) 30.3% 52%, oklch(0.4 0.11 ${hue}) 52.3% 76%, oklch(0.29 0.08 ${hue}) 76.3%)`;
}

function Card({ project, index }: { project: Project; index: number }) {
  const { tr } = usePrefs();
  return (
    <li>
      <Reveal delay={index * 0.1}>
        <div
          className="relative flex h-[27rem] flex-col justify-between overflow-hidden rounded-[1.75rem] text-white sm:h-[36rem]"
          style={{ background: field(project.hue, index), ...artColors }}
        >
          <h3 className="p-7 font-display text-4xl font-semibold leading-none tracking-[-0.045em] sm:p-10 sm:text-5xl">{project.title}</h3>
          <ProjectArt id={project.id} className="mx-auto mb-6 w-full max-w-xl sm:mb-10" />
          <div className="grain" />
        </div>
        <p className="mt-6 max-w-lg text-pretty px-2.5 text-[1.0625rem] font-medium leading-snug text-muted">
          <span className="text-foreground">{tr(project.tag)}.</span> {tr(project.description)}
        </p>
        <p className="mt-3 px-2.5 text-sm text-muted">{project.stack.join(", ")}</p>
      </Reveal>
    </li>
  );
}

/** The projects without a scene of their own. */
export function Gallery() {
  const { tr } = usePrefs();
  return (
    <section className="wrap py-24 sm:py-36">
      <SectionTitle note={tr(t.projects.note)}>{tr(t.projects.title)}</SectionTitle>
      <ul className="grid gap-x-5 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <Card key={p.id} project={p} index={i} />
        ))}
      </ul>
    </section>
  );
}
