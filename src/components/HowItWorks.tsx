import { Suspense, lazy, useState } from "react";
import { snippets, type SnippetId } from "../lib/snippets";
import { usePrefs } from "../lib/prefs";
import { IconInfo } from "./icons";

const CodeSheet = lazy(() => import("./CodeSheet"));

/** Small button that opens the explanation, and the code, of an animation. */
export function HowItWorks({ id, className = "" }: { id: SnippetId; className?: string }) {
  const { tr } = usePrefs();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={tr(snippets[id].title)}
        title={tr(snippets[id].title)}
        aria-haspopup="dialog"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className={`grid size-12 place-items-center rounded-full border border-border bg-background/40 text-muted transition-colors hover:bg-surface-secondary hover:text-foreground ${className}`}
      >
        <IconInfo width={18} height={18} />
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <CodeSheet id={id} open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
}
