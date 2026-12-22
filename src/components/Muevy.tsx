import { Link } from "@tanstack/react-router";
import { motion, motionValue, useTransform } from "motion/react";
import { muevy, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { Scene, sceneLink, type SubjectProps } from "./Scene";
import { IconArrow } from "./icons";

/** From one country to the other: -1 at the origin, 1 at the destination. */
const leg = (v: number) => Math.max(-1, Math.min(1, (v - 0.5) / 0.36));

const layers = [
  { name: "mTLS", radius: 47, place: "left-0 top-[4%] -translate-x-1/3" },
  { name: "MLE", radius: 39, place: "right-[4%] top-[4%]" },
  { name: "PCI DSS", radius: 31, place: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3" },
];

/** One layer of protection: the ring closes around the payment, then says its name. */
function Shield({ progress, index }: SubjectProps & { index: number }) {
  const { name, radius, place } = layers[index];
  const start = 0.3 + index * 0.08;
  const pathLength = useTransform(progress, [start, start + 0.12], [0, 1]);
  const opacity = useTransform(progress, [start + 0.06, start + 0.12], [0, 1]);
  return (
    <>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.6" />
        <motion.circle cx="50" cy="50" r={radius} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" style={{ pathLength }} />
      </svg>
      <motion.span data-scene style={{ opacity }} className={`absolute whitespace-nowrap rounded-full bg-[#06181d] px-3 py-1 text-sm font-semibold text-white ${place}`}>
        {name}
      </motion.span>
    </>
  );
}

/** A dark world seen from the side, with its lights on. */
function World({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-1/2 aspect-square w-[min(62vw,30rem)] ${side === "left" ? "left-0 -translate-x-[58%]" : "right-0 translate-x-[58%]"} -translate-y-[38%]`}>
      <div className="size-full rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.3)_1.5px,transparent_2px)] bg-[#06181d] [background-size:15px_15px]" />
    </div>
  );
}

function Journey({ progress }: SubjectProps) {
  // The path is the parabola drawn below: 32% to each side, 26% up in the middle.
  const x = useTransform(progress, (v) => `${leg(v) * 32}%`);
  const y = useTransform(progress, (v) => `${leg(v) ** 2 * 26 - 14}%`);
  const turn = useTransform(progress, [0.44, 0.56], [0, 180]);
  const trail = useTransform(progress, [0.14, 0.86], ["inset(0% 82% 0% 0%)", "inset(0% 18% 0% 0%)"]);
  const arrived = useTransform(progress, [0.84, 0.92], [0, 1]);
  const path = "M18 62 Q50 10 82 62";

  return (
    <div className="absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2">
      <World side="left" />
      <World side="right" />
      <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-white/45" />

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d={path} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div data-scene style={{ clipPath: trail }} className="absolute inset-0">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
          <path d={path} fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>
      <motion.div data-scene style={{ opacity: arrived }} className="absolute left-[82%] top-[62%] size-0">
        <div className="absolute size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.75),transparent)]" />
      </motion.div>

      <motion.div data-scene style={{ x, y }} className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 aspect-square w-[min(44vw,min(30svh,13rem))] -translate-x-1/2 -translate-y-1/2">
          <Coin turn={turn} />
          {layers.map((l, i) => (
            <Shield key={l.name} progress={progress} index={i} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const face = "absolute inset-0 grid place-items-center rounded-full font-display text-[clamp(1.75rem,8vw,3rem)] font-semibold [backface-visibility:hidden]";

/** The currency changes as the payment crosses the border. */
function Coin({ turn }: { turn: ReturnType<typeof useTransform<number, number>> }) {
  return (
    <div className="absolute inset-[25%] [perspective:600px]">
      <motion.div data-scene style={{ rotateY: turn }} className="absolute inset-0 [transform-style:preserve-3d]">
        <div className={`${face} bg-[#06181d] text-white`}>$</div>
        <div className={`${face} bg-white text-[#06181d] [transform:rotateY(180deg)]`}>€</div>
      </motion.div>
    </div>
  );
}

const halfway = motionValue(0.6);

/** Muevy: a payment leaves one country, closes its layers of protection and arrives in the other. */
export function Muevy() {
  const { tr } = usePrefs();
  return (
    <Scene
      color="light-teal"
      label={muevy.label}
      title={muevy.title}
      steps={muevy.steps}
      subject={Journey}
      still={
        <div className="relative h-80">
          <Journey progress={halfway} />
        </div>
      }
      foot={
        <Link to="/work/$slug" params={{ slug: "muevy" }} className={sceneLink} {...moodProps("wink")}>
          {tr(t.projects.more)}
          <IconArrow width={16} height={16} />
        </Link>
      }
    />
  );
}
