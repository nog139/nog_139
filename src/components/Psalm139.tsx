import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { psalm } from "../lib/content";
import { setMood } from "../lib/mood";
import { usePrefs } from "../lib/prefs";

export function openPsalm() {
  window.dispatchEvent(new Event("psalm:open"));
}

export function Psalm139() {
  const { tr, lang } = usePrefs();
  const [open, setOpen] = useState(false);
  const typed = useRef("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable]")) return;
      typed.current = (typed.current + e.key).slice(-3);
      if (typed.current === "139") setOpen(true);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("psalm:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("psalm:open", onOpen);
    };
  }, []);

  useEffect(() => {
    setMood(open ? "happy" : "idle");
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    console.log(
      `%c139%c\n${psalm.verse.pt.join("\n")}\n— ${psalm.ref.pt}\n\n(${psalm.hint.pt})`,
      "font: 800 64px system-ui; color: transparent; -webkit-text-stroke: 2px #888;",
      "font: 14px system-ui; color: #888;",
    );
  }, []);

  const lines = psalm.verse[lang];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={tr(psalm.ref)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[70] grid cursor-pointer place-items-center overflow-hidden bg-background/[0.97] px-6 sm:bg-background/85 sm:backdrop-blur-xl"
        >
          <motion.div
            aria-hidden
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute size-[110vmin]"
          >
            <div className="fx-glow size-full" />
          </motion.div>

          <div className="relative max-w-3xl text-center">
            <motion.p
              initial={{ y: 40, opacity: 0, filter: "blur(12px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="fx-text font-display text-[clamp(6rem,24vw,14rem)] font-semibold leading-none tracking-[-0.06em]"
            >
              139
            </motion.p>

            <div className="mt-6 font-display text-[clamp(1.15rem,3vw,2rem)] font-medium leading-snug tracking-[-0.02em]" lang={lang === "pt" ? "pt-BR" : "en"}>
              {lines.map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                  transition={{ delay: 0.6 + i * 0.45, duration: 0.7 }}
                  className={i === lines.length - 1 ? "fx-text mt-2" : i < 2 ? "text-muted" : ""}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + lines.length * 0.45 }}
              className="mt-6 text-muted"
            >
              — {tr(psalm.ref)}
            </motion.p>

            <button
              ref={closeRef}
              onClick={() => setOpen(false)}
              className="mt-10 rounded-full border border-separator h-11 px-5 text-sm text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              {tr(psalm.close)} · esc
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
