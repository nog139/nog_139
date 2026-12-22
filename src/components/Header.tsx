import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useMotionValueEvent, useScroll } from "motion/react";
import { t } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { openPalette } from "./CommandPalette";
import { IconCommand, IconMoon, IconSun } from "./icons";

const links = [
  ["projects", t.nav.projects],
  ["work", t.nav.work],
  ["about", t.nav.about],
  ["contact", t.nav.contact],
] as const;

const tool = "grid h-11 min-w-11 place-items-center rounded-full text-sm text-muted transition-colors hover:bg-surface-secondary hover:text-foreground";

export function Header() {
  const { tr, lang, setLang, theme, toggleTheme } = usePrefs();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? "border-separator bg-background/80 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" hash="" className="font-display text-xl font-semibold tracking-[-0.04em]" aria-label="vn.139, home">
          vn<span className="fx-text">.</span>139
        </Link>

        <div className="flex items-center">
          <ul className="mr-3 hidden items-center md:flex">
            {links.map(([hash, label]) => (
              <li key={hash}>
                <Link to="/" hash={hash} className="block rounded-full px-3.5 py-2.5 text-[0.95rem] text-muted transition-colors hover:text-foreground">
                  {tr(label)}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label={lang === "pt" ? "Switch to English" : "Mudar para português"}
            className={tool}
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={lang === "pt" ? (theme === "dark" ? "Usar tema claro" : "Usar tema escuro") : theme === "dark" ? "Use light theme" : "Use dark theme"}
            className={tool}
          >
            {theme === "dark" ? <IconSun width={18} height={18} /> : <IconMoon width={18} height={18} />}
          </button>
          <button type="button" onClick={openPalette} aria-label="Menu (Ctrl+K)" title="Ctrl+K" className={`${tool} -mr-3`}>
            <IconCommand width={18} height={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}
