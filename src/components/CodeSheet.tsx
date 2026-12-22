import { Modal } from "@heroui/react/modal";
import { t } from "../lib/content";
import { usePrefs } from "../lib/prefs";
import { snippets, type SnippetId } from "../lib/snippets";

const tokens =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("[^"\n]*"|`[^`]*`)|\b(const|return|function|if|import|from)\b|(<\/?[A-Za-z][\w.]*|\/>)|\b(\d+(?:\.\d+)?)\b/g;
const colors = ["var(--muted)", "var(--code-string)", "var(--code-keyword)", "var(--code-tag)", "var(--code-number)"];

function highlight(code: string) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(tokens)) {
    out.push(code.slice(last, m.index));
    const kind = m.slice(1).findIndex((g) => g !== undefined);
    out.push(
      <span key={m.index} style={{ color: colors[kind] }}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export default function CodeSheet({ id, open, onOpenChange }: { id: SnippetId; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { tr } = usePrefs();
  const snippet = snippets[id];

  return (
    <Modal isOpen={open} onOpenChange={onOpenChange}>
      <Modal.Backdrop>
        <Modal.Container size="lg">
          <Modal.Dialog aria-label={tr(snippet.title)} className="overflow-hidden p-0">
            <div className="p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">{tr(snippet.title)}</h2>
              <p className="mt-3 text-pretty leading-relaxed text-muted">{tr(snippet.text)}</p>
            </div>
            <pre className="max-h-[45svh] overflow-auto border-y border-separator bg-surface-secondary p-6 font-mono text-[13px] leading-relaxed sm:px-8" tabIndex={0}>
              <code>{highlight(snippet.code)}</code>
            </pre>
            <div className="flex items-center justify-between gap-4 px-6 py-4 text-sm text-muted sm:px-8">
              <span>{snippet.file}</span>
              <button type="button" onClick={() => onOpenChange(false)} className="h-11 rounded-full border border-border px-5 text-foreground transition-colors hover:bg-surface-secondary">
                {tr(t.how.close)}
              </button>
            </div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
