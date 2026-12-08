import { useState } from "react";
import { FRONTIER_BENCHMARKS } from "../data/benchmarks";

type ChartMetric = "score" | "cost";

export function BenchmarkChart() {
  const [metric, setMetric] = useState<ChartMetric>("score");

  const maxCost = Math.max(
    ...FRONTIER_BENCHMARKS.map((r) => Math.max(r.freehandCost, r.baselineCost)),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--ink-secondary)]">
          在 5 个高难度领域 × 3 个前沿模型家族共 11 项设置中，Freehand 在每一项上均实现{" "}
          <strong className="text-[var(--ink-primary)]">
            {metric === "score" ? "最高得分" : "最低单任务成本"}
          </strong>
          。
        </p>

        <div
          role="radiogroup"
          aria-label="基准图表指标切换"
          className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-sm font-medium"
        >
          <button
            type="button"
            role="radio"
            aria-checked={metric === "score"}
            onClick={() => setMetric("score")}
            className={`rounded-lg px-3.5 py-1.5 transition-[background-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              metric === "score"
                ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            得分对比（% 越高越好）
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={metric === "cost"}
            onClick={() => setMetric("cost")}
            className={`rounded-lg px-3.5 py-1.5 transition-[background-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              metric === "cost"
                ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            单任务成本（$ 越低越好）
          </button>
        </div>
      </div>

      {/* 无嵌套卡片笼子：以清晰分割线组织两列对比 */}
      <div className="grid gap-x-10 gap-y-5 border-t border-[var(--border-subtle)] pt-5 md:grid-cols-2">
        {FRONTIER_BENCHMARKS.map((row) => {
          const fhVal = metric === "score" ? row.freehandScore : row.freehandCost;
          const baseVal = metric === "score" ? row.baselineScore : row.baselineCost;
          const fhWidth =
            metric === "score" ? `${fhVal}%` : `${Math.max(5, (fhVal / maxCost) * 100)}%`;
          const baseWidth =
            metric === "score" ? `${baseVal}%` : `${Math.max(5, (baseVal / maxCost) * 100)}%`;

          return (
            <div key={row.id} className="border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold text-[var(--ink-primary)]">{row.benchmark}</span>
                <span className="font-mono text-sm text-[var(--ink-muted)]">{row.model}</span>
              </div>

              <div className="mt-2.5 space-y-2 text-sm">
                <div>
                  <div className="mb-1 flex justify-between font-medium">
                    <span className="text-[var(--ink-primary)]">Freehand</span>
                    <span className="font-mono font-bold text-[var(--accent-brand)] tabular-nums">
                      {metric === "score" ? `${fhVal.toFixed(1)}%` : `$${fhVal.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width: fhWidth,
                        background: "var(--fh-spectrum)",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[var(--ink-muted)]">
                    <span>{row.baselineName}</span>
                    <span className="font-mono tabular-nums">
                      {metric === "score" ? `${baseVal.toFixed(1)}%` : `$${baseVal.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full bg-[var(--border-strong)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: baseWidth }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
