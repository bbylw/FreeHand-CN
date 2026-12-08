import { AlertTriangle, ArrowLeft, ArrowRight, Info, Lightbulb, ListTree, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { ResponsiveTable } from "../components/ResponsiveTable";
import { DOC_GROUPS, DOC_PAGES, getDocPage, type DocBlock } from "../data/docs";
import { attachDialogLightDismiss, closeDialogSmoothly } from "../lib/polyfills";
import { useRouter } from "../lib/routerContext";

function renderBlock(block: DocBlock, idx: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={idx} className="leading-7 text-[var(--ink-secondary)]">
          {block.text}
        </p>
      );
    case "callout": {
      const Icon =
        block.tone === "warning" ? AlertTriangle : block.tone === "tip" ? Lightbulb : Info;
      const borderClass =
        block.tone === "warning"
          ? "border-amber-500/35 bg-[var(--surface-tint-amber)]"
          : block.tone === "tip"
            ? "border-blue-500/30 bg-[var(--surface-tint-blue)]"
            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]";
      return (
        <aside
          key={idx}
          className={`rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${borderClass}`}
        >
          <div className="flex items-start gap-2.5">
            <Icon
              className="mt-0.5 size-4 shrink-0 text-[var(--accent-brand)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-semibold text-[var(--ink-primary)]">{block.title}</div>
              <p className="mt-1 text-[var(--ink-secondary)]">{block.text}</p>
            </div>
          </div>
        </aside>
      );
    }
    case "code":
      return <CodeBlock key={idx} code={block.code} lang={block.lang} caption={block.caption} />;
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          key={idx}
          className={`space-y-2 pl-5 text-[var(--ink-secondary)] ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="leading-7">
              {item}
            </li>
          ))}
        </ListTag>
      );
    }
    case "table":
      return (
        <ResponsiveTable
          key={idx}
          caption={block.caption}
          headers={block.headers}
          rows={block.rows}
        />
      );
  }
}

export default function DocsPage() {
  const { route, navigate } = useRouter();
  const doc = getDocPage(route.docSlug);
  const currentIdx = DOC_PAGES.findIndex((p) => p.slug === doc.slug);
  const prevDoc = currentIdx > 0 ? DOC_PAGES[currentIdx - 1] : null;
  const nextDoc = currentIdx < DOC_PAGES.length - 1 ? DOC_PAGES[currentIdx + 1] : null;

  const [activeSectionId, setActiveSectionId] = useState(doc.sections[0]?.id ?? "");
  const resolvedActiveSectionId = doc.sections.some((s) => s.id === activeSectionId)
    ? activeSectionId
    : (doc.sections[0]?.id ?? "");
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.title = `${doc.title} | Freehand 文档`;
  }, [doc]);

  useEffect(() => {
    const headings = doc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 },
    );

    for (const h of headings) observer.observe(h);
    return () => observer.disconnect();
  }, [doc]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly(drawer);
    };
    const detachLightDismiss = attachDialogLightDismiss(drawer, () => {
      void closeDialogSmoothly(drawer);
    });

    drawer.addEventListener("cancel", onCancel);
    return () => {
      drawer.removeEventListener("cancel", onCancel);
      detachLightDismiss();
    };
  }, []);

  const handleSelectDoc = (slug: string) => {
    void closeDialogSmoothly(drawerRef.current);
    navigate(`/docs/${slug}`);
  };

  const renderSidebarNav = () => (
    <nav aria-label="文档章节导航" className="space-y-6">
      {DOC_GROUPS.map((group) => {
        const items = DOC_PAGES.filter((p) => p.group === group);
        return (
          <div key={group}>
            <div className="px-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {group}
            </div>
            <ul className="mt-2 list-none space-y-1 p-0">
              {items.map((item) => {
                const active = item.slug === doc.slug;
                return (
                  <li key={item.slug}>
                    <a
                      href={`/docs/${item.slug}`}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectDoc(item.slug);
                      }}
                      className={`block rounded-lg px-2.5 py-1.5 text-sm transition ${
                        active
                          ? "bg-[var(--surface-tint-rose)] font-semibold text-[var(--accent-brand)]"
                          : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* 移动端文档目录触发条 */}
      <div className="lab-card mb-5 flex items-center justify-between px-3.5 py-2.5 lg:hidden">
        <span className="text-sm font-medium text-[var(--ink-secondary)]">
          {doc.group} / <strong className="text-[var(--ink-primary)]">{doc.title}</strong>
        </span>
        <button
          type="button"
          onClick={() => drawerRef.current?.showModal()}
          className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ps-2.5 pe-3 py-1 text-sm font-semibold text-[var(--ink-primary)]"
        >
          <ListTree className="size-3.5 text-[var(--accent-brand)]" aria-hidden="true" />
          <span>文档目录</span>
        </button>
      </div>

      {/* 移动端原生 <dialog> 抽屉 */}
      <dialog ref={drawerRef} className="mwg-drawer" aria-labelledby="docs-drawer-title">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
          <h2 id="docs-drawer-title" className="text-sm font-bold text-[var(--ink-primary)]">
            Freehand 文档
          </h2>
          <button
            type="button"
            autoFocus
            aria-label="关闭文档目录"
            onClick={() => void closeDialogSmoothly(drawerRef.current)}
            className="pressable inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--ink-secondary)] transition-[background-color,color] duration-150 ease-out hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain p-4">{renderSidebarNav()}</div>
      </dialog>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* 左侧固定导航栏 */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain pr-2">
            {renderSidebarNav()}
          </div>
        </aside>

        {/* 中间正文 */}
        <main className="min-w-0 lg:col-span-7">
          <article className="lab-card p-6 sm:p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-brand)]">
              {doc.group}
            </div>
            <h1
              id="main-content"
              tabIndex={-1}
              className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
            >
              {doc.title}
            </h1>
            <p className="mt-3 border-b border-[var(--border-subtle)] pb-6 text-base leading-relaxed text-[var(--ink-secondary)]">
              {doc.description}
            </p>

            <div className="mt-8 space-y-10">
              {doc.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                    <a
                      href={`/docs/${doc.slug}#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/docs/${doc.slug}#${section.id}`);
                      }}
                      className="hover:text-[var(--accent-brand)]"
                    >
                      {section.heading}
                    </a>
                  </h2>
                  <div className="space-y-4">
                    {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                  </div>
                </section>
              ))}
            </div>

            {/* 上一篇 / 下一篇 */}
            <nav
              aria-label="文档翻页"
              className="mt-12 grid gap-3 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2"
            >
              {prevDoc ? (
                <a
                  href={`/docs/${prevDoc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/docs/${prevDoc.slug}`);
                  }}
                  className="lab-card-elevated flex items-center gap-3 p-4"
                >
                  <ArrowLeft
                    className="size-4 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs text-[var(--ink-muted)]">上一篇</div>
                    <div className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                      {prevDoc.title}
                    </div>
                  </div>
                </a>
              ) : (
                <div />
              )}

              {nextDoc && (
                <a
                  href={`/docs/${nextDoc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/docs/${nextDoc.slug}`);
                  }}
                  className="lab-card-elevated flex items-center justify-end gap-3 p-4 text-end"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-[var(--ink-muted)]">下一篇</div>
                    <div className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                      {nextDoc.title}
                    </div>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </a>
              )}
            </nav>
          </article>
        </main>

        {/* 右侧粘性本页目录 */}
        <aside className="hidden lg:col-span-2 lg:block">
          <div className="sticky top-20">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              本页目录
            </div>
            <ul className="mt-3 list-none space-y-2 border-l border-[var(--border-subtle)] p-0 pl-3 text-xs">
              {doc.sections.map((s) => {
                const isActive = resolvedActiveSectionId === s.id;
                return (
                  <li key={s.id}>
                    <a
                      href={`/docs/${doc.slug}#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/docs/${doc.slug}#${s.id}`);
                      }}
                      className={`block py-0.5 leading-relaxed transition-[color] duration-150 ease-out ${
                        isActive
                          ? "font-semibold text-[var(--accent-brand)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {s.heading}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
