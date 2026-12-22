import { Suspense, lazy, useEffect, useState } from "react";

const CommandPalette = lazy(() => import("./CommandPalette"));

export function openPalette() {
  window.dispatchEvent(new Event("palette:open"));
}

/** Listens for Ctrl/⌘ + K and only then downloads the palette. */
export function PaletteHost() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, []);

  return loaded ? (
    <Suspense fallback={null}>
      <CommandPalette open={open} setOpen={setOpen} />
    </Suspense>
  ) : null;
}
