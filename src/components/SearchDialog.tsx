import { ArrowRight, FileText, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DOC_PAGES } from "../data/docs";
import { attachDialogLightDismiss, closeDialogSmoothly } from "../lib/polyfills";
import { useRouter } from "../lib/routerContext";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  title: string;
  group: string;
  snippet: string;
  href: string;
}

const ALL_ENTRIES: SearchHit[] = DOC_PAGES.flatMap((doc) =>
  doc.sections.map((sec) => {
    const firstText = sec.blocks
      .map((b) => {
        if (b.type === "paragraph" || b.type === "callout") return b.text;
        if (b.type === "code") return b.code;
        if (b.type === "list") return b.items.join(" ");
        return b.rows.flat().join(" ");
      })
      .join(" ")
      .slice(0, 140);

    return {
      id: `${doc.slug}#${sec.id}`,
      title: `${doc.title} · ${sec.heading}`,
      group: doc.group,
      snippet: firstText,
      href: `/docs/${doc.slug}#${sec.id}`,
    };
  }),
);

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ENTRIES.slice(0, 8);
    return ALL_ENTRIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    ).slice(0, 12);
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly(dialog).then(() => onClose());
    };
    const onNativeClose = () => {
      onClose();
    };
    const detachLightDismiss = attachDialogLightDismiss(dialog, () => {
      void closeDialogSmoothly(dialog).then(() => onClose());
    });

    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onNativeClose);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onNativeClose);
      detachLightDismiss();
    };
  }, [onClose]);

  const handleSelect = (href: string) => {
    const dialog = dialogRef.current;
    void closeDialogSmoothly(dialog).then(() => {
      onClose();
      navigate(href);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex].href);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="mwg-dialog"
      aria-labelledby="search-dialog-title"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
        <Search className="size-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
        <h1 id="search-dialog-title" className="visually-hidden">
          搜索 Freehand 文档
        </h1>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="搜索文档、命令、配置项（如 gateway、acp、安全）..."
          aria-label="搜索关键词"
          autoFocus
          className="w-full rounded-md bg-transparent px-1.5 py-0.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
        />
        <button
          type="button"
          onClick={() => void closeDialogSmoothly(dialogRef.current).then(() => onClose())}
          aria-label="关闭搜索弹窗"
          className="pressable inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition-[background-color,color] duration-150 ease-out hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto overscroll-contain p-2" style={{ maxHeight: "26rem" }}>
        {results.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]">
            未找到匹配 “{query}” 的文档内容。
          </p>
        ) : (
          <ul className="m-0 list-none space-y-1 p-0">
            {results.map((hit, idx) => (
              <li key={hit.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(hit.href)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 text-start transition-[background-color,color] duration-100 ease-out ${
                    idx === activeIndex
                      ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <FileText
                      className="mt-0.5 size-4 shrink-0 text-[var(--accent-brand)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                          {hit.title}
                        </span>
                        <span className="shrink-0 rounded bg-[var(--bg-page)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                          {hit.group}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-muted)]">
                        {hit.snippet}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 size-3.5 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-2 text-[11px] text-[var(--ink-muted)]">
        <span>↑↓ 选择 · Enter 跳转</span>
        <span>Esc 或点击空白处关闭</span>
      </div>
    </dialog>
  );
}
