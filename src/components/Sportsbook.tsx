import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView, useTransform } from "motion/react";
import { sportsbook, t } from "../lib/content";
import { moodProps } from "../lib/mood";
import { usePrefs } from "../lib/prefs";
import { Scene, sceneLink, type SubjectProps } from "./Scene";
import { IconArrow } from "./icons";

/** Made-up odds, one row per match. */
const opening = [
  [1.85, 3.4, 4.2],
  [2.3, 3.1, 2.95],
  [1.6, 3.8, 5.1],
];

type Move = { row: number; col: number; up: boolean } | null;

/** Changes one odd at a time while the board is on screen, like a live feed does. */
function useLiveOdds(live: boolean) {
  const [state, setState] = useState<{ odds: number[][]; move: Move }>({ odds: opening, move: null });
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      setState(({ odds }) => {
        const row = Math.floor(Math.random() * 3);
        const col = Math.floor(Math.random() * 3);
        const base = opening[row][col];
        // Odds wander, but never far from where they opened.
        const up = odds[row][col] < base ? true : odds[row][col] > base ? false : Math.random() > 0.5;
        const next = odds.map((r) => [...r]);
        next[row][col] = Math.round((odds[row][col] + (up ? 0.05 : -0.05)) * 100) / 100;
        return { odds: next, move: { row, col, up } };
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [live]);
  return state;
}

/** Each brand has its own look over the same parts. */
const skins = [
  { board: "border-white/12 bg-[#16080b] text-white", cell: "bg-white/10", soft: "text-white/60", up: "bg-[#3ddc84] text-black", down: "bg-[#ff5d6c] text-black", dot: "bg-[#ff5d6c]", round: "rounded-[1.5rem]", inner: "rounded-lg" },
  { board: "border-black/8 bg-white text-[#141416]", cell: "bg-black/6", soft: "text-black/60", up: "bg-[#141416] text-white", down: "bg-[#141416] text-white", dot: "bg-[#141416]", round: "rounded-md", inner: "rounded-none" },
];

type Feed = ReturnType<typeof useLiveOdds>;

function Row({ feed, index, skin }: { feed: Feed; index: number; skin: (typeof skins)[number] }) {
  const { tr } = usePrefs();
  const [home, away] = tr(sportsbook.matches[index]).split(" x ");
  return (
    <div className="flex items-center justify-between gap-3 py-2 sm:gap-6 sm:py-3 [@media(max-height:800px)]:py-1.5">
      <span className="min-w-0 text-left text-[0.8rem] font-medium leading-tight sm:text-xl sm:leading-tight">
        <span className="block truncate">{home}</span>
        <span className="block truncate">{away}</span>
      </span>
      <span className="flex shrink-0 gap-1.5 sm:gap-2">
        {feed.odds[index].map((odd, col) => {
          const moved = feed.move?.row === index && feed.move.col === col;
          return (
            <span
              key={col}
              className={`grid h-10 w-14 place-items-center text-sm font-semibold tabular-nums transition-colors duration-500 sm:h-14 sm:w-24 sm:text-2xl [@media(max-height:800px)]:h-10 ${skin.inner} ${moved ? (feed.move?.up ? skin.up : skin.down) : skin.cell}`}
            >
              {odd.toFixed(2)}
            </span>
          );
        })}
      </span>
    </div>
  );
}

function Board({ look, rows }: { look: 0 | 1; rows: React.ReactNode[] }) {
  const { tr } = usePrefs();
  const skin = skins[look];
  return (
    <div className={`w-full border px-4 pb-2 pt-3 sm:px-9 sm:pb-5 sm:pt-6 ${skin.board} ${skin.round}`}>
      <div className="flex items-center justify-between pb-1 text-sm font-semibold sm:text-base">
        <span className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${skin.dot}`} />
          {tr(sportsbook.live)}
        </span>
        <span className={`flex gap-1.5 text-center text-xs sm:gap-2 sm:text-sm ${skin.soft}`}>
          {["1", "X", "2"].map((h) => (
            <span key={h} className="w-14 sm:w-24">
              {h}
            </span>
          ))}
        </span>
      </div>
      {rows}
    </div>
  );
}

/** A part of the board that flies in and finds its place. */
function Part({ progress, index, children }: SubjectProps & { index: number; children: React.ReactNode }) {
  const range = [0.02 + index * 0.06, 0.16 + index * 0.06];
  const side = index % 2 ? 1 : -1;
  const x = useTransform(progress, range, [`${side * 55}%`, "0%"]);
  const y = useTransform(progress, range, [`${(index - 1) * 70}%`, "0%"]);
  const rotate = useTransform(progress, range, [side * 9, 0]);
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.div data-scene style={{ x, y, rotate, opacity }} className={index === 2 ? "[@media(max-height:800px)]:hidden" : ""}>
      {children}
    </motion.div>
  );
}

const box = "absolute left-1/2 top-1/2 w-[min(88vw,46rem,78svh)] -translate-x-1/2 -translate-y-1/2";

function Boards({ progress }: SubjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const feed = useLiveOdds(useInView(ref));
  const range = [0.64, 0.8];
  const frontX = useTransform(progress, range, ["0%", "-22%"]);
  const frontY = useTransform(progress, range, ["0%", "-9%"]);
  const frontTurn = useTransform(progress, range, [0, -5]);
  const backX = useTransform(progress, range, ["0%", "22%"]);
  const backY = useTransform(progress, range, ["0%", "9%"]);
  const backTurn = useTransform(progress, range, [0, 5]);
  const backOpacity = useTransform(progress, [0.62, 0.66], [0, 1]);
  const scale = useTransform(progress, range, [1, 0.76]);
  const row = (look: 0 | 1) => [0, 1, 2].map((i) => <Row key={i} feed={feed} index={i} skin={skins[look]} />);

  return (
    <div ref={ref} className="absolute inset-0">
      <div className={box}>
        <motion.div data-scene style={{ x: backX, y: backY, rotate: backTurn, scale, opacity: backOpacity }}>
          <Board look={1} rows={row(1).map((r, i) => <div key={i} className={i === 2 ? "[@media(max-height:800px)]:hidden" : ""}>{r}</div>)} />
        </motion.div>
      </div>
      <div className={box}>
        <motion.div data-scene style={{ x: frontX, y: frontY, rotate: frontTurn, scale }}>
          <Board
            look={0}
            rows={row(0).map((r, i) => (
              <Part key={i} progress={progress} index={i}>
                {r}
              </Part>
            ))}
          />
        </motion.div>
      </div>
    </div>
  );
}

function StillBoard() {
  const feed: Feed = { odds: opening, move: { row: 1, col: 0, up: true } };
  return (
    <div className="mx-auto w-[min(88vw,46rem)]">
      <Board look={0} rows={[0, 1, 2].map((i) => <Row key={i} feed={feed} index={i} skin={skins[0]} />)} />
    </div>
  );
}

/** Reals and BetGo: the board is built part by part, the odds move, one core becomes two brands. */
export function Sportsbook() {
  const { tr } = usePrefs();
  return (
    <Scene
      color="light-red"
      label={sportsbook.label}
      title={sportsbook.title}
      steps={sportsbook.steps}
      subject={Boards}
      still={<StillBoard />}
      foot={
        <Link to="/work/$slug" params={{ slug: "ux-group" }} className={sceneLink} {...moodProps("wink")}>
          {tr(t.projects.more)}
          <IconArrow width={16} height={16} />
        </Link>
      }
    />
  );
}
