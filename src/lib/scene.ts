import type { RefObject } from "react";
import { useScroll, type MotionValue } from "motion/react";

/**
 * Progress of a tall section with a sticky stage: 0 when it sticks, 1 when it lets go.
 * Motion hands opacity and clipPath to the browser, so ranges used with it must stay between 0 and 1.
 */
export function useScene(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  return useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
}

/** Progress of an element coming up the screen: 0 when it appears, 1 when its end shows. */
export function useArrival(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  return useScroll({ target: ref, offset: ["start end", "end end"] }).scrollYProgress;
}
