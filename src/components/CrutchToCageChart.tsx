import { useState } from "react";
import { CROSSOVER_DATA } from "../data/benchmarks";

/**
 * 灵感源自官网“From Crutch to Cage”反转实验的交互式 SVG 图表：
 * 原创重制为适应浅色笔记纸与深色画板的双主题矢量图表，支持鼠标与键盘聚焦探查。
 */
export function CrutchToCageChart() {
  const [activeId, setActiveId] = useState<string>("opus-55");
  const activePoint = CROSSOVER_DATA.find((d) => d.id === activeId) ?? CROSSOVER_DATA[4];

  const chartW = 860;
  const chartH = 310;
  const padL = 52;
  const padR = 24;
  const padT = 36;
  const padB = 56;
  const plotH = chartH - padT - padB;
  const maxVal = 70;

  const yPos = (val: number) => padT + plotH - (val / maxVal) * plotH;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--ink-secondary)]">
        <div className="flex flex-wrap items-center gap-6">
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block size-3 rounded-xs border border-[var(--ink-primary)] bg-[var(--border-strong)]"
              aria-hidden="true"
            />
            <span>各家族第一方 Harness</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block size-3 rounded-xs border border-[var(--ink-primary)]"
              style={{ background: "var(--fh-spectrum)" }}
              aria-hidden="true"
            />
            <span className="font-medium text-[var(--ink-primary)]">Freehand（自主决策）</span>
          </span>
        </div>
        <span className="text-sm text-[var(--ink-muted)]">
          基准：Terminal-Bench 4 五轮均值（%）
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartW} ${chartH}`}
          role="img"
          aria-label="Terminal-Bench 4 上较弱模型与前沿模型的得分反转对比图"
          className="h-auto w-full min-w-[640px] select-none"
        >
          <defs>
            <linearGradient id="fh-chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff8a2a" />
              <stop offset="45%" stopColor="#ff4d8d" />
              <stop offset="100%" stopColor="#7a4dff" />
            </linearGradient>
            <filter id="fh-pencil" x="-4%" y="-4%" width="108%" height="108%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.03"
                numOctaves="2"
                seed="5"
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" />
            </filter>
          </defs>

          {/* 水平参考刻度线 */}
          {[0, 20, 40, 60].map((tick) => {
            const y = yPos(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={chartW - padR}
                  y2={y}
                  stroke="var(--border-subtle)"
                  strokeDasharray={tick === 0 ? undefined : "4 4"}
                  strokeWidth={tick === 0 ? 1.8 : 1}
                />
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--ink-muted)"
                  fontSize="13"
                  className="tabular-nums"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* 中间分水岭虚线 */}
          <line
            x1={445}
            y1={18}
            x2={445}
            y2={chartH - padB + 16}
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <text
            x={250}
            y={20}
            textAnchor="middle"
            fill="var(--ink-secondary)"
            fontSize="14"
            fontWeight="600"
          >
            较弱模型（预设作为拐杖）
          </text>
          <text
            x={645}
            y={20}
            textAnchor="middle"
            fill="var(--accent-brand)"
            fontSize="14"
            fontWeight="700"
          >
            前沿模型（撤掉牢笼后全面反超）
          </text>

          {/* 6 组交互柱形 */}
          {CROSSOVER_DATA.map((d, index) => {
            const groupOffset = index < 3 ? 80 + index * 120 : 482 + (index - 3) * 124;
            const barW = 30;
            const gap = 8;
            const bY = yPos(d.baselineScore);
            const fY = yPos(d.freehandScore);
            const bH = yPos(0) - bY;
            const fH = yPos(0) - fY;
            const diff = d.freehandScore - d.baselineScore;
            const isSelected = d.id === activeId;

            return (
              <g
                key={d.id}
                tabIndex={0}
                role="button"
                aria-label={`${d.model}：${d.baselineName} ${d.baselineScore}% 对比 Freehand ${d.freehandScore}%`}
                onMouseEnter={() => setActiveId(d.id)}
                onFocus={() => setActiveId(d.id)}
                onClick={() => setActiveId(d.id)}
                className="cursor-pointer outline-none"
              >
                {/* 选中背景高亮框 */}
                <rect
                  x={groupOffset - 12}
                  y={padT - 4}
                  width={barW * 2 + gap + 24}
                  height={plotH + 38}
                  rx="10"
                  fill={isSelected ? "var(--bg-elevated)" : "transparent"}
                  stroke={isSelected ? "var(--border-strong)" : "transparent"}
                  strokeWidth="1"
                  className="transition-[fill,stroke] duration-150 ease-out"
                />

                {/* 第一方基线柱 */}
                <rect
                  x={groupOffset}
                  y={bY}
                  width={barW}
                  height={bH}
                  rx="4"
                  fill="var(--border-strong)"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.2"
                  filter="url(#fh-pencil)"
                />
                <text
                  x={groupOffset + barW / 2}
                  y={bY - 7}
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="13"
                  className="tabular-nums"
                >
                  {d.baselineScore.toFixed(1)}
                </text>

                {/* Freehand 棱镜柱 */}
                <rect
                  x={groupOffset + barW + gap}
                  y={fY}
                  width={barW}
                  height={fH}
                  rx="4"
                  fill="url(#fh-chart-grad)"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.2"
                  filter="url(#fh-pencil)"
                />
                <text
                  x={groupOffset + barW + gap + barW / 2}
                  y={fY - 7}
                  textAnchor="middle"
                  fill="var(--accent-brand)"
                  fontSize="13"
                  fontWeight="700"
                  className="tabular-nums"
                >
                  {d.freehandScore.toFixed(1)}
                </text>

                {/* 模型名称与差值标注 */}
                <text
                  x={groupOffset + barW + gap / 2}
                  y={chartH - 26}
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="13"
                  fontWeight={isSelected ? "700" : "500"}
                >
                  {d.model}
                </text>
                <text
                  x={groupOffset + barW + gap / 2}
                  y={chartH - 8}
                  textAnchor="middle"
                  fill={diff > 0 ? "var(--accent-brand)" : "var(--cage-red)"}
                  fontSize="13"
                  fontWeight="600"
                  className="tabular-nums"
                >
                  {diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1)} 分
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 交互洞察条 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5 text-sm">
        <div>
          <strong className="text-[var(--ink-primary)]">{activePoint.model}</strong>
          <span className="mx-2 text-[var(--ink-muted)]">·</span>
          <span className="text-[var(--ink-secondary)]">{activePoint.insight}</span>
        </div>
        <span className="font-mono text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
          {activePoint.baselineName} {activePoint.baselineScore}% vs Freehand{" "}
          {activePoint.freehandScore}%
        </span>
      </div>
    </div>
  );
}
