import { BookOpen, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "../lib/routerContext";
import { useColorScheme } from "../lib/theme";
import { BrandMark, GitHubIcon } from "./BrandMark";

interface SiteHeaderProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: "首页", href: "/" },
  { label: "从拐杖到牢笼", href: "/#philosophy" },
  { label: "真实案例", href: "/#cases" },
  { label: "基准评测", href: "/#benchmarks" },
  { label: "快速开始", href: "/#quickstart" },
  { label: "文档", href: "/docs/overview" },
] as const;

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const { route, navigate } = useRouter();
  const { toggleScheme, resolved } = useColorScheme();
  const popoverRef = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const showSurface = scrolled || route.page === "docs";

  const isCurrent = (href: string): boolean => {
    if (href === "/") return route.page === "home" && !route.hash;
    if (href.startsWith("/docs")) return route.page === "docs";
    return route.page === "home" && `/${route.hash}` === href;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    popoverRef.current?.hidePopover?.();
    navigate(href);
  };

  return (
    <header
      className={`site-header sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        showSurface
          ? "border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        跳转到主要内容
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--ink-primary)] no-underline whitespace-nowrap"
        >
          <BrandMark size={28} />
          <span>Freehand</span>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const current = isCurrent(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={current ? "page" : undefined}
                className="nav-link rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-[var(--ink-secondary)] transition-[color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="pressable inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 ps-2.5 pe-3 py-1.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-[color,border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            aria-label="搜索文档与命令"
          >
            <Search className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">搜索文档</span>
            <kbd className="hidden text-[13px] font-medium text-[var(--ink-muted)] sm:inline-block">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleScheme}
            aria-label={resolved === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="pressable inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 text-[var(--ink-secondary)] transition-[color,border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Sun className="show-in-dark size-4" aria-hidden="true" />
            <Moon className="show-in-light size-4" aria-hidden="true" />
            <span className="visually-hidden">
              {resolved === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            </span>
          </button>

          <a
            href="https://github.com/microsoft/FreeHand"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Freehand GitHub 仓库"
            className="pressable hidden size-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 text-[var(--ink-secondary)] transition-[color,border-color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
          >
            <GitHubIcon className="size-4" />
          </a>

          <button
            type="button"
            className="pressable menu-button inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 text-[var(--ink-primary)] lg:hidden"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-label="打开导航菜单"
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>

          <ul
            ref={popoverRef}
            id="site-menu"
            className="site-menu-popover m-0 list-none gap-1"
            {...({ popover: "auto" } as Record<string, string>)}
          >
            {NAV_LINKS.map((item) => {
              const current = isCurrent(item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={current ? "page" : undefined}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
                  >
                    {item.href.startsWith("/docs") && (
                      <BookOpen className="size-4 text-[var(--accent-brand)]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
            <li className="mt-1 border-t border-[var(--border-subtle)] pt-1">
              <a
                href="https://github.com/microsoft/FreeHand"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
              >
                <GitHubIcon className="size-4" />
                <span>GitHub 仓库</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
