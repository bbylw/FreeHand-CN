import { useCallback, useEffect, useState } from "react";

export type ResolvedScheme = "light" | "dark";
export type StoredScheme = "light" | "dark" | null;

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): ResolvedScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredScheme(): StoredScheme {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function applyMetaContent(value: "light" | "dark" | "light dark"): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value;
  }
}

function suppressTransitionsDuringThemeSwitch(applyFn: () => void): void {
  if (typeof document === "undefined") {
    applyFn();
    return;
  }

  const style = document.createElement("style");
  style.append(document.createTextNode("*,*::before,*::after{transition:none !important}"));
  document.head.appendChild(style);

  applyFn();
  if (document.body.offsetHeight < 0) return;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      style.remove();
    });
  });
}

/**
 * 遵循 Modern Web Guidance `dark-mode-toggle` 规范的两态头部切换器：
 * - 底层数据模型支持 system(null) / light / dark
 * - 切换时若目标与当前系统偏好一致，则移除存储恢复跟随系统；否则写入显式覆盖。
 * - 绝不在系统变化恰好匹配时清除用户的显式存储。
 */
export function useColorScheme() {
  const [stored, setStored] = useState<StoredScheme>(() => getStoredScheme());
  const [system, setSystem] = useState<ResolvedScheme>(() => getSystemScheme());

  const resolved: ResolvedScheme = stored ?? system;

  useEffect(() => {
    applyMetaContent(stored ?? "light dark");
  }, [stored]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      suppressTransitionsDuringThemeSwitch(() => {
        setSystem(e.matches ? "dark" : "light");
      });
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setStored(getStoredScheme());
      }
    };

    mq.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      mq.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleScheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentRendered = getStoredScheme() ?? currentSystem;
    const target: ResolvedScheme = currentRendered === "dark" ? "light" : "dark";

    suppressTransitionsDuringThemeSwitch(() => {
      if (target === currentSystem) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore storage errors
        }
        setStored(null);
        applyMetaContent("light dark");
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch {
          // ignore storage errors
        }
        setStored(target);
        applyMetaContent(target);
      }
    });
  }, []);

  return {
    resolved,
    stored,
    system,
    toggleScheme,
  };
}
