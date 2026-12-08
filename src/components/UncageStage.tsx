import { Cpu, Gauge, Terminal, Wrench } from "lucide-react";
import { useState } from "react";

type StageMode = "freehand" | "traditional";

const STAGES = {
  freehand: {
    promptWeight: 3,
    toolsCount: "1 个 bash 工具",
    promptLabel: "0.35K 启动说明",
    steps: [
      {
        label: "探索环境",
        summary: "模型直接组合 rg 与 pytest 定位模块，单轮只返回关键行",
        action: 'bash({ command: "rg -n \\"word_count\\" src/ && pytest -q", timeout_s: 30 })',
        observation: "src/textkit.py 未找到 word_count；当前 5 个基础测试通过 (0.4s)",
        meter: "上下文 2.1K / 200K · 缓存命中 81% · 费用 $0.008 · 用时 1.9s",
      },
      {
        label: "编写与执行",
        summary: "自主设定 45 秒命令超时，一次性写入实现和七个单元测试",
        action: "bash({ command: \"python3 - <<'EOF' ... && pytest -v\", timeout_s: 45 })",
        observation: "已更新 textkit.py 与 test_textkit.py；12 / 12 测试全部通过",
        meter: "上下文 4.8K / 200K · 缓存命中 86% · 费用 $0.019 · 用时 4.6s",
      },
      {
        label: "管理上下文",
        summary: "模型主动裁剪中间日志，只留下差异摘要进入后续回合",
        action: "prune_history(keep=['summary', 'diff_stat'])",
        observation: "任务完成：新增 word_count 与 7 个单元测试，12 项测试全部通过",
        meter: "上下文 2.9K / 200K · 缓存命中 91% · 费用 $0.024 · 用时 6.1s",
      },
    ],
  },
  traditional: {
    promptWeight: 68,
    toolsCount: "24 个预设工具",
    promptLabel: "12.8K 规范提示与 Schema",
    steps: [
      {
        label: "探索环境",
        summary: "每次请求都要携带庞大的系统指令与几十个预设工具定义",
        action: 'read_file("src/textkit.py") + list_dir("src/") + grep_search(...)',
        observation: "多轮串行只读工具调用，受固定轮询和步骤提醒限制",
        meter: "上下文 18.4K / 200K · 缓存命中 42% · 费用 $0.041 · 用时 6.8s",
      },
      {
        label: "编写与执行",
        summary: "只能调用受限文件编辑工具与固定 120 秒超时的命令行工具",
        action: 'replace_file_content(...) + run_command("pytest")',
        observation: "因固定格式校验重试一次；12 / 12 测试通过",
        meter: "上下文 31.2K / 200K · 缓存命中 48% · 费用 $0.079 · 用时 14.3s",
      },
      {
        label: "管理上下文",
        summary: "到达预设上下文阈值后被动触发自动摘要，丢失部分执行细节",
        action: "auto_compact_threshold_triggered()",
        observation: "任务完成：额外消耗大量系统提示与多轮工具往返",
        meter: "上下文 24.0K / 200K · 缓存命中 35% · 费用 $0.112 · 用时 19.4s",
      },
    ],
  },
} as const;

export function UncageStage() {
  const [mode, setMode] = useState<StageMode>("freehand");
  const [stepIndex, setStepIndex] = useState(0);

  const current = STAGES[mode];
  const activeStep = current.steps[stepIndex] ?? current.steps[0];

  return (
    <div className="code-surface prism-border-top mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border shadow-2xl">
      {/* 顶部控制栏：一体式分段开关 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
          <Terminal className="size-4 text-[#ff5e8e]" aria-hidden="true" />
          <span>运行时决策对比舞台</span>
        </div>

        <div
          role="radiogroup"
          aria-label="选择运行模式"
          className="inline-flex rounded-xl border border-white/15 bg-black/50 p-1 text-[13px]"
        >
          <button
            type="button"
            role="radio"
            aria-checked={mode === "freehand"}
            onClick={() => setMode("freehand")}
            className={`rounded-lg px-3.5 py-1.5 font-medium transition-[background-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mode === "freehand" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            Freehand 自主决策
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={mode === "traditional"}
            onClick={() => setMode("traditional")}
            className={`rounded-lg px-3.5 py-1.5 font-medium transition-[background-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mode === "traditional" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            传统框架 预设牢笼
          </button>
        </div>
      </div>

      {/* 主舞台双区：左视野构成 + 右执行终端 */}
      <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* 左侧：步骤切换与上下文视野占比 */}
        <div className="flex flex-col justify-between gap-6 p-5 lg:col-span-5">
          <div>
            <div className="text-[13px] font-medium text-slate-400">初始上下文开销占比</div>
            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: `${current.promptWeight}%`,
                  background: mode === "freehand" ? "var(--fh-spectrum)" : "#ef4444",
                }}
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-slate-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="size-3.5 text-amber-400" aria-hidden="true" />
                {current.promptLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wrench className="size-3.5 text-sky-400" aria-hidden="true" />
                {current.toolsCount}
              </span>
            </div>
          </div>

          {/* 3 步流程选择器 */}
          <div className="space-y-1.5" role="tablist" aria-label="任务执行阶段">
            {current.steps.map((step, idx) => {
              const selected = idx === stepIndex;
              return (
                <button
                  key={step.label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setStepIndex(idx)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-start transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    selected
                      ? "border-white/25 bg-white/10 text-white"
                      : "border-transparent bg-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  <div className="text-sm font-semibold">{step.label}</div>
                  <div className="mt-0.5 text-[13px] leading-snug text-slate-300">
                    {step.summary}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 右侧：真实命令行动作与底部计量表 */}
        <div className="flex flex-col justify-between gap-4 p-5 font-mono text-[13px] leading-relaxed lg:col-span-7">
          <div className="space-y-3.5">
            <div className="rounded-xl border border-white/10 bg-black/55 p-3.5">
              <div className="text-[13px] font-medium text-slate-400">模型发出的指令</div>
              <div className="mt-1.5 break-all text-sky-300">{activeStep.action}</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
              <div className="text-[13px] font-medium text-slate-400">环境返回结果</div>
              <div className="mt-1.5 text-slate-200">{activeStep.observation}</div>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13px] tabular-nums ${
              mode === "freehand"
                ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                : "border-rose-400/25 bg-rose-500/10 text-rose-300"
            }`}
          >
            <Gauge className="size-4 shrink-0" aria-hidden="true" />
            <span>{activeStep.meter}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
