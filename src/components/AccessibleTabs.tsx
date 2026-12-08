import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface AccessibleTabsProps {
  ariaLabel: string;
  items: TabItem[];
  defaultTabId?: string;
}

export function AccessibleTabs({ ariaLabel, items, defaultTabId }: AccessibleTabsProps) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(defaultTabId ?? items[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    for (const item of items) {
      const panel = panelRefs.current[item.id];
      if (!panel) continue;
      if (item.id !== activeId) {
        panel.setAttribute("hidden", "until-found");
      } else {
        panel.removeAttribute("hidden");
      }
      const onBeforeMatch = () => {
        setActiveId(item.id);
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    }
    return () => {
      for (const fn of cleanups) fn();
    };
  }, [activeId, items]);

  const selectTab = (id: string, focusButton = false) => {
    setActiveId(id);
    const btn = tabRefs.current[id];
    if (btn) {
      btn.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
      if (focusButton) btn.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = items.length - 1;

    if (nextIndex >= 0) {
      e.preventDefault();
      selectTab(items[nextIndex].id, true);
    }
  };

  return (
    <div className="mwg-tabs">
      <div
        className="mwg-tablist"
        aria-label={ariaLabel}
        {...({ focusgroup: "tablist nomemory" } as Record<string, string>)}
      >
        {items.map((item, idx) => {
          const isSelected = item.id === activeId;
          const tabDomId = `${baseId}-tab-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={tabDomId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className="mwg-tab-btn"
              onClick={() => selectTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              {...(isSelected ? ({ focusgroupstart: "" } as Record<string, string>) : {})}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div>
        {items.map((item) => {
          const isSelected = item.id === activeId;
          const tabDomId = `${baseId}-tab-${item.id}`;
          return (
            <div
              key={item.id}
              ref={(el) => {
                panelRefs.current[item.id] = el;
              }}
              role="tabpanel"
              aria-labelledby={tabDomId}
              tabIndex={isSelected ? 0 : undefined}
              className="mwg-tabpanel"
              hidden={!isSelected}
            >
              <div className="tab-panel-body pt-5">{item.content}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
