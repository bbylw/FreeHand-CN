import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { RouterContext, type RouteState } from "./routerContext";

const DEFAULT_DOC_SLUG = "overview";

function parseLocation(urlOrPath?: string): RouteState {
  const loc =
    typeof window !== "undefined"
      ? new URL(urlOrPath ?? window.location.href, window.location.origin)
      : new URL("https://freehand-cn.localhost/");

  let rawPath = loc.pathname;
  if (rawPath.length > 1 && rawPath.endsWith("/")) {
    rawPath = rawPath.slice(0, -1);
  }

  if (rawPath === "/docs" || rawPath.startsWith("/docs/")) {
    const slug = rawPath.replace(/^\/docs\/?/, "") || DEFAULT_DOC_SLUG;
    return {
      pathname: `/docs/${slug}`,
      hash: loc.hash,
      page: "docs",
      docSlug: slug,
    };
  }

  return {
    pathname: "/",
    hash: loc.hash,
    page: "home",
    docSlug: DEFAULT_DOC_SLUG,
  };
}

function scrollToTargetOrTop(hash: string, routeFocusTarget?: boolean): void {
  if (hash) {
    const id = decodeURIComponent(hash.slice(1));
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  if (routeFocusTarget) {
    const heading = document.getElementById("main-content");
    heading?.focus({ preventScroll: true });
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parseLocation());

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocation();
      setRoute(next);
      requestAnimationFrame(() => scrollToTargetOrTop(next.hash, true));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const targetUrl = new URL(to, window.location.origin);
    const next = parseLocation(targetUrl.href);
    const current = parseLocation();

    const samePageAndHash = next.pathname === current.pathname && next.hash === current.hash;

    if (samePageAndHash) {
      scrollToTargetOrTop(next.hash, false);
      return;
    }

    const isSamePageAnchorOnly = next.pathname === current.pathname && next.hash !== current.hash;

    if (isSamePageAnchorOnly) {
      window.history.pushState(null, "", `${next.pathname}${next.hash}`);
      setRoute(next);
      requestAnimationFrame(() => scrollToTargetOrTop(next.hash, false));
      return;
    }

    const commit = () => {
      window.history.pushState(null, "", `${next.pathname}${next.hash}`);
      flushSync(() => {
        setRoute(next);
      });
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof document.startViewTransition === "function" && !reduceMotion) {
      const transition = document.startViewTransition(commit);
      void transition.finished.finally(() => {
        requestAnimationFrame(() => scrollToTargetOrTop(next.hash, true));
      });
    } else {
      commit();
      requestAnimationFrame(() => scrollToTargetOrTop(next.hash, true));
    }
  }, []);

  const value = useMemo(() => ({ route, navigate }), [route, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}
