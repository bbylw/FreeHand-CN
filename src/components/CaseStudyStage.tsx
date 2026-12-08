import { CASE_STUDIES } from "../data/benchmarks";
import { AccessibleTabs } from "./AccessibleTabs";

export function CaseStudyStage() {
  return (
    <AccessibleTabs
      ariaLabel="四大真实任务案例对比"
      items={CASE_STUDIES.map((cs) => ({
        id: cs.id,
        label: cs.tabLabel,
        content: (
          <div className="grid gap-8 pt-2 lg:grid-cols-12 lg:items-start">
            {/* 左侧：清晰直观的耗材与执行对比（无嵌套卡片边框） */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">{cs.headline}</h3>
                <p className="mt-1 font-mono text-sm text-[var(--ink-muted)]">{cs.taskMeta}</p>
              </div>

              <div className="space-y-5 border-t border-[var(--border-subtle)] pt-5">
                {/* 基线框架 */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--ink-secondary)]">
                      {cs.baseline.name}
                    </span>
                    <span className="font-mono font-semibold text-[var(--cage-red)] tabular-nums">
                      {cs.baseline.cost} · {cs.baseline.primaryMetric}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full bg-[var(--border-strong)]"
                      style={{ width: `${cs.baseline.costRatio}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--ink-muted)]">
                    {cs.baseline.details.map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                    <span className="font-medium text-[var(--cage-red)]">
                      结果：{cs.baseline.outcome}
                    </span>
                  </div>
                </div>

                {/* Freehand */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {cs.freehand.name}
                    </span>
                    <span className="font-mono font-bold text-[var(--accent-brand)] tabular-nums">
                      {cs.freehand.cost} · {cs.freehand.primaryMetric}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${cs.freehand.costRatio}%`,
                        background: "var(--fh-spectrum)",
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--ink-secondary)]">
                    {cs.freehand.details.map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                    <span className="font-semibold text-[var(--accent-emerald)]">
                      结果：{cs.freehand.outcome}（{cs.freehand.savingsBadge}）
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧：原因解构 */}
            <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5 text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <div className="text-sm font-semibold text-[var(--ink-primary)]">
                  为什么传统框架会变慢或变贵
                </div>
                <p className="mt-1.5">{cs.summary}</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--accent-brand)]">
                  Freehand 把决定交给模型后
                </div>
                <p className="mt-1.5">{cs.reason}</p>
              </div>
            </div>
          </div>
        ),
      }))}
    />
  );
}
