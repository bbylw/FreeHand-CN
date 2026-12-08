import { lazy, Suspense, useEffect, useState } from "react";
import { ScrollProgress } from "./components/ScrollProgress";
import { SearchDialog } from "./components/SearchDialog";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { RouterProvider } from "./lib/router";
import { useRouter } from "./lib/routerContext";
import { LandingPage } from "./pages/LandingPage";

const DocsPage = lazy(() => import("./pages/DocsPage"));

function AppShell() {
  const { route } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-dvh flex flex-col">
      <ScrollProgress />
      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />

      <div className="flex-1">
        {route.page === "docs" ? (
          <Suspense
            fallback={
              <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[var(--ink-muted)]">
                正在加载文档…
              </div>
            }
          >
            <DocsPage />
          </Suspense>
        ) : (
          <LandingPage />
        )}
      </div>

      <SiteFooter />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
