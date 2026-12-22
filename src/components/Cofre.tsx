import { motion, useTransform } from "motion/react";
import { cofre, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { CardBack, CardFront } from "./ProjectArt";
import { Scene, sceneLink, type SubjectProps } from "./Scene";
import { IconArrow } from "./icons";

/** A closed card of the fan. `place` goes from -2 (left) to 2 (right). */
function FanCard({ progress, place }: SubjectProps & { place: number }) {
  const x = useTransform(progress, [0.08, 0.38], ["0%", `${place * 58}%`]);
  const y = useTransform(progress, [0.08, 0.38], ["0%", `${Math.abs(place) * 7}%`]);
  const rotate = useTransform(progress, [0.08, 0.38], [place * 1.5, place * 9]);
  const opacity = useTransform(progress, [0.62, 0.8], [1, 0.35]);
  return (
    <motion.div data-scene style={{ x, y, rotate, opacity }} className="absolute inset-0">
      <CardBack />
    </motion.div>
  );
}

function Cards({ progress }: SubjectProps) {
  const turn = useTransform(progress, [0.42, 0.68], [180, 0]);
  const scale = useTransform(progress, [0.42, 0.55, 0.68], [1, 1.06, 1.02]);
  return (
    <div className="absolute left-1/2 top-1/2 aspect-[5/8] h-full max-h-[27rem] -translate-x-1/2 -translate-y-1/2 [perspective:1200px]">
      {[-2, 2, -1, 1].map((place) => (
        <FanCard key={place} progress={progress} place={place} />
      ))}
      <motion.div data-scene style={{ rotateY: turn, scale }} className="absolute inset-0 [transform-style:preserve-3d]">
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <CardFront />
        </div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <CardBack />
        </div>
      </motion.div>
    </div>
  );
}

/** O Cofre: the pack fans out, the odds come first, the card turns. */
export function Cofre() {
  const { tr } = usePrefs();
  return (
    <Scene
      id="projects"
      color="light-violet"
      label={cofre.label}
      title={cofre.title}
      steps={cofre.steps}
      subject={Cards}
      still={
        <div className="mx-auto w-48">
          <CardFront />
        </div>
      }
      foot={
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="text-center text-[1.2rem] font-semibold tracking-[-0.015em]">{tr(cofre.role)}</span>
          <a href={cofre.url} target="_blank" rel="noreferrer" className={sceneLink} {...moodProps("happy")}>
            {tr(t.projects.visit)} {new URL(cofre.url).hostname}
            <IconArrow width={16} height={16} />
          </a>
        </div>
      }
    />
  );
}
