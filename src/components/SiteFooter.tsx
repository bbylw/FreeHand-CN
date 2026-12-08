import { useRouter } from "../lib/routerContext";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  const { navigate } = useRouter();

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 py-14 text-sm text-[var(--ink-secondary)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <a
              href="/"
              onClick={(e) => go(e, "/")}
              className="inline-flex items-center gap-2.5 text-base font-bold text-[var(--ink-primary)] no-underline"
            >
              <BrandMark size={26} />
              <span>Freehand</span>
            </a>
            <p className="mt-3 max-w-md text-base leading-relaxed">
              Freehand 属于微软研究院 <strong>AgentOpt</strong> 系列。只给前沿模型一段约 200
              词的运行说明、一个{" "}
              <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-sm">bash</code>{" "}
              工具与自主管理上下文的能力。
            </p>
            <p className="mt-3 text-sm text-[var(--ink-muted)]">
              MIT License · 内容同步自{" "}
              <a
                href="https://github.com/microsoft/FreeHand/blob/main/README.zh-CN.md"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--ink-primary)]"
              >
                microsoft/FreeHand
              </a>
              。
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[var(--ink-primary)]">学术与生态资源</h2>
            <ul className="mt-3 list-none space-y-2 p-0">
              <li>
                <a
                  href="https://arxiv.org/abs/2612.02442"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)]"
                >
                  arXiv 论文 (2612.02442)
                </a>
              </li>
              <li>
                <a
                  href="https://microsoft.github.io/FreeHand/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)]"
                >
                  官网
                </a>
              </li>
              <li>
                <a
                  href="https://pypi.org/project/freehand-ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)]"
                >
                  PyPI: freehand-ai
                </a>
              </li>
              <li>
                <a
                  href="https://microsoft.github.io/SkillOpt/agentopt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)]"
                >
                  AgentOpt 系列主页
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          商标说明：Freehand 与 OpenAI、Anthropic、Google 无关联，也未获其背书；文中提及
          ChatGPT、Codex、Claude、Claude Code、Gemini 和 Gemini CLI 仅用于说明兼容性。
        </div>
      </div>
    </footer>
  );
}
