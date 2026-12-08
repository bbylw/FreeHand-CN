import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CodeBlockProps {
  code: string;
  lang?: string;
  caption?: string;
}

const ICON_LAYER =
  "[grid-area:1/1] transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:scale-100 motion-reduce:blur-[0px]";
const ICON_SHOWN = "scale-100 opacity-100 blur-[0px]";
const ICON_HIDDEN = "scale-[0.25] opacity-0 blur-[4px]";

export function CodeBlock({ code, lang = "bash", caption }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-surface overflow-hidden rounded-xl border text-sm shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[13px] text-slate-400">
        <span className="font-mono">{caption ? `${caption} · ${lang}` : lang}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "已复制代码" : "复制代码"}
          className="pressable inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 ps-2.5 pe-3 py-1 text-[13px] font-medium text-slate-200 transition-[background-color,border-color] duration-150 ease-out hover:bg-white/10"
        >
          <span className="grid place-items-center" aria-hidden="true">
            <Copy className={`size-3.5 ${ICON_LAYER} ${copied ? ICON_HIDDEN : ICON_SHOWN}`} />
            <Check
              className={`size-3.5 text-emerald-400 ${ICON_LAYER} ${copied ? ICON_SHOWN : ICON_HIDDEN}`}
            />
          </span>
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
      <span className="visually-hidden" aria-live="polite">
        {copied ? "代码已复制到剪贴板" : ""}
      </span>
    </div>
  );
}
