import { ArrowRight, Check, Copy, FileText, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { AccessibleTabs } from "../components/AccessibleTabs";
import { BenchmarkChart } from "../components/BenchmarkChart";
import { CaseStudyStage } from "../components/CaseStudyStage";
import { CodeBlock } from "../components/CodeBlock";
import { CrutchToCageChart } from "../components/CrutchToCageChart";
import { ResponsiveTable } from "../components/ResponsiveTable";
import { UncageStage } from "../components/UncageStage";
import {
  AGENTOPT_SERIES,
  BIBTEX_CITATION,
  FAQ_ITEMS,
  FRONTIER_BENCHMARKS,
  HERO_METRICS,
  PHILOSOPHY_COMPARISON,
  PROVIDERS_LIST,
} from "../data/benchmarks";
import { useRouter } from "../lib/routerContext";

const ICON_LAYER =
  "[grid-area:1/1] transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:scale-100 motion-reduce:blur-[0px]";
const ICON_SHOWN = "scale-100 opacity-100 blur-[0px]";
const ICON_HIDDEN = "scale-[0.25] opacity-0 blur-[4px]";

export function LandingPage() {
  const { navigate } = useRouter();
  const [copiedBib, setCopiedBib] = useState(false);
  const [playDesktopDemo, setPlayDesktopDemo] = useState(false);

  useEffect(() => {
    document.title = "Freehand：把决定权交给模型的智能体运行框架";
  }, []);

  const handleCopyBib = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_CITATION);
      setCopiedBib(true);
      window.setTimeout(() => setCopiedBib(false), 1800);
    } catch {
      setCopiedBib(false);
    }
  };

  return (
    <main>
      {/* 第一屏：通顶棱镜光晕 + 居中巨幅标题 + 唯一主 CTA + 宽幅交互舞台 */}
      <section className="hero-prism-wash -mt-16 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1
              id="main-content"
              tabIndex={-1}
              className="text-[clamp(2.65rem,6.6vw,5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              撤掉
              <span className="relative mx-1 inline-block text-[var(--cage-red)]">
                牢笼
                <svg
                  viewBox="0 0 180 86"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] overflow-visible"
                >
                  <ellipse
                    cx="90"
                    cy="43"
                    rx="82"
                    ry="36"
                    fill="none"
                    stroke="var(--cage-red)"
                    strokeWidth="3.2"
                    strokeDasharray="6 4"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              ，把终端
              <span className="relative inline-block">
                <span className="prism-text">交还模型</span>
                <svg
                  viewBox="0 0 260 22"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                >
                  <path
                    d="M4 15 Q 72 4, 148 11 T 256 8"
                    fill="none"
                    stroke="url(#fh-hero-brush)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="fh-hero-brush" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ff8a2a" />
                      <stop offset="45%" stopColor="#ff4d8d" />
                      <stop offset="100%" stopColor="#3a78ff" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[60ch] text-balance text-[1.0625rem] leading-relaxed text-[var(--ink-secondary)]">
              只给前沿模型一段约 200 词的运行说明、一个{" "}
              <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[0.925em] text-[var(--ink-primary)]">
                bash
              </code>{" "}
              工具和一块计量表，其余决定全部交给它自己。
            </p>

            <div className="mt-7 flex justify-center">
              <a
                href="/#quickstart"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/#quickstart");
                }}
                className="pressable inline-flex items-center gap-2 rounded-xl bg-[var(--ink-primary)] ps-6 pe-5 py-3 text-base font-semibold text-[var(--bg-page)] shadow-md transition-[opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90"
              >
                <Terminal className="size-4" aria-hidden="true" />
                <span>立即安装 Freehand</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <UncageStage />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 章节二：从拐杖到牢笼 */}
        <section
          id="philosophy"
          className="below-fold-section scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-20"
        >
          <div>
            <h2 className="section-h2">能力越强，预设越像牢笼</h2>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
              苦涩的教训指出，人为写进系统的规则起初有用，最终都会被通用方法超越。主流框架在模型看到任务之前就替它定好了工作流、二十多个工具以及固定阈值的上下文压缩。对较弱的模型，这些预设是拐杖；对前沿模型，它们变成了牢笼。
            </p>
          </div>

          <div className="lab-card mt-10 p-5 sm:p-7">
            <CrutchToCageChart />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Freehand 只留下一条规则：把决定还给模型
              </h3>
              <ul className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {PHILOSOPHY_COMPARISON.map((row) => (
                  <li
                    key={row.decision}
                    className="grid gap-1.5 py-3.5 text-base sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-semibold text-[var(--ink-primary)] sm:col-span-4">
                      {row.decision}
                    </span>
                    <div className="space-y-1 sm:col-span-8">
                      <div className="text-sm text-[var(--ink-muted)]">常见框架：{row.typical}</div>
                      <div className="font-medium text-[var(--ink-primary)]">
                        <span className="hl-mark">Freehand：{row.freehand}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <figure>
                <div className="rounded-2xl bg-[#fbfcfe] p-3 content-image shadow-sm">
                  <img
                    src="/assets/harness-overview.png"
                    alt="主流框架与 Freehand 架构对比：主流框架给模型详细指令、20多个预设工具和固定阈值自动压缩；Freehand 只给约 200 词运行说明、1 个 bash 工具与自定超时，由模型自己裁剪历史。"
                    width={3870}
                    height={1340}
                    loading="lazy"
                    className="h-auto w-full rounded-[4px]"
                  />
                </div>
                <figcaption className="mt-2.5 text-sm text-[var(--ink-muted)]">
                  面向模型仅保留约 0.35K tokens 与一个 bash
                  工具；面向人类提供完整桌面应用、浏览器工作台与编辑器 ACP 协议支持。
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 章节三：四大真实案例现场对照 */}
        <section
          id="cases"
          className="below-fold-section scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-20"
        >
          <div>
            <h2 className="section-h2">四场真实任务，看放手之后发生了什么</h2>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
              在 GUI
              操作、长文档解析、长时等待任务和生物结构打分四个真实场景里，同样一个前沿模型，只是把选择权从硬编码工具流还给模型自己，成本和耗时就出现了数量级差异。
            </p>
          </div>

          <div className="lab-card mt-10 p-5 sm:p-7">
            <CaseStudyStage />
          </div>
        </section>

        {/* 章节四：五领域全面评测 */}
        <section
          id="benchmarks"
          className="below-fold-section scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-20"
        >
          <div>
            <h2 className="section-h2">五个高难度领域，全部更高分且更低成本</h2>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
              横跨 Terminal-Bench 4、Terminal-Bench Science、Agents&apos; Last Exam、OSWorld 2.1 与
              AutomationBench，在 GPT-6-astra、Claude Opus 5.5 与 Gemini 4 Carbon 共 11
              项设置中全面胜出。
            </p>
          </div>

          {/* 开放式数字排印区：无边框卡片，纯排版张力与 tabular-nums */}
          <div className="mt-10 grid gap-8 border-y border-[var(--border-subtle)] py-8 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div key={m.label}>
                <div className="text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none tracking-tight text-[var(--ink-primary)] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-2.5 text-sm font-semibold text-[var(--accent-brand)]">
                  {m.label}（{m.delta}）
                </div>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-muted)]">{m.detail}</p>
              </div>
            ))}
          </div>

          <div className="lab-card mt-10 p-5 sm:p-7">
            <AccessibleTabs
              ariaLabel="五领域基准结果视图"
              items={[
                {
                  id: "chart",
                  label: "交互图表对比",
                  content: <BenchmarkChart />,
                },
                {
                  id: "table",
                  label: "完整 11 项数据表",
                  content: (
                    <ResponsiveTable
                      caption="Freehand 与第一方框架在五大基准、三大前沿模型上的得分与单任务成本"
                      headers={["基准", "模型", "Freehand 得分", "Freehand 成本", "第一方基线"]}
                      rows={FRONTIER_BENCHMARKS.map((r) => [
                        r.benchmark,
                        r.model,
                        <strong
                          key={`${r.id}-s`}
                          className="font-mono text-[var(--accent-brand)] tabular-nums"
                        >
                          {r.freehandScore.toFixed(1)}%
                        </strong>,
                        <span key={`${r.id}-c`} className="font-mono font-semibold tabular-nums">
                          ${r.freehandCost.toFixed(2)}
                        </span>,
                        <span key={`${r.id}-b`} className="tabular-nums">
                          {r.baselineName} {r.baselineScore.toFixed(1)}% · $
                          {r.baselineCost.toFixed(2)}
                        </span>,
                      ])}
                    />
                  ),
                },
                {
                  id: "overview-img",
                  label: "论文总览图",
                  content: (
                    <figure>
                      <div className="rounded-2xl bg-[#fbfcfe] p-3 content-image shadow-sm">
                        <img
                          src="/assets/readme-header-benchmarks.png"
                          alt="Freehand 与第一方框架、OpenCode、Pi、DeepSeek Harness 在五个基准上的平均表现对比"
                          width={3200}
                          height={1800}
                          loading="lazy"
                          className="h-auto w-full rounded-[4px]"
                        />
                      </div>
                      <figcaption className="mt-3 text-center text-sm text-[var(--ink-muted)]">
                        论文汇总图：GPT-6-astra 与 Claude Opus 5.5 五项基准平均得分
                        63.2%、单任务成本 $3.23、归一化耗时 31.7 分钟。
                      </figcaption>
                    </figure>
                  ),
                },
              ]}
            />
          </div>
        </section>

        {/* 章节五：安装与多端工作台 */}
        <section
          id="quickstart"
          className="below-fold-section scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-20"
        >
          <div>
            <h2 className="section-h2">一条命令上手，终端、浏览器与桌面共享会话</h2>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
              原生支持 macOS（Apple Silicon 与 Intel）及 Linux（x64）；在 Windows 上可通过 WSL2
              稳定运行命令行与 Web 界面（原生 Windows 即将支持）。
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lab-card p-5 sm:p-6 lg:col-span-6">
              <AccessibleTabs
                ariaLabel="安装与启动命令"
                items={[
                  {
                    id: "curl",
                    label: "一键脚本",
                    content: (
                      <div className="space-y-4">
                        <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                          自动安装 uv（若缺失）并配置带 Python 3.12 的独立 Freehand 环境。
                        </p>
                        <CodeBlock
                          lang="bash"
                          caption="macOS / Linux / WSL2"
                          code="curl -LsSf https://raw.githubusercontent.com/microsoft/FreeHand/main/install.sh | sh"
                        />
                      </div>
                    ),
                  },
                  {
                    id: "pypi",
                    label: "PyPI 与 uv",
                    content: (
                      <CodeBlock
                        lang="bash"
                        caption="Python 3.10+ 直接安装"
                        code={`pip install freehand-ai
# 或通过 uv tool 安装与升级：
uv tool install freehand-ai
freehand update`}
                      />
                    ),
                  },
                  {
                    id: "cli",
                    label: "常用命令",
                    content: (
                      <CodeBlock
                        lang="bash"
                        caption="登录、交互、无界面管道与浏览器"
                        code={`freehand login                       # ChatGPT Plus/Pro 登录
cd your/project
freehand                             # 当前目录交互会话
freehand -c                          # 继续上次会话
freehand -p "fix the failing test"   # 无界面批处理模式
freehand web                         # 打开浏览器工作台`}
                      />
                    ),
                  },
                  {
                    id: "desktop-cmd",
                    label: "桌面端与 ACP",
                    content: (
                      <div className="space-y-4">
                        <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                          macOS 下载未签名预览版拖入 Applications
                          后，首次打开前请执行一次隔离属性清理；也可用{" "}
                          <code className="rounded bg-[var(--bg-elevated)] px-1 font-mono text-sm">
                            freehand acp
                          </code>{" "}
                          接入 Zed 等编辑器。
                        </p>
                        <CodeBlock
                          lang="bash"
                          caption="解除 macOS 隔离或从源码构建"
                          code={`xattr -cr /Applications/Freehand.app
# 或源码启动桌面端（Node 22.12+）：
cd desktop && npm install && npm run app`}
                        />
                      </div>
                    ),
                  },
                ]}
              />

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href="/docs/overview"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/docs/overview");
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-brand)] hover:underline"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  <span>浏览全部 10 篇技术文档</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <figure>
                <div className="code-surface overflow-hidden rounded-2xl border p-2 shadow-xl">
                  <div className="flex items-center justify-between px-2.5 pb-2 pt-0.5 text-[13px] text-slate-400">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-white/15" />
                      <span className="size-2.5 rounded-full bg-white/15" />
                      <span className="size-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="font-mono text-slate-300">Freehand Desktop</span>
                    <button
                      type="button"
                      onClick={() => setPlayDesktopDemo((prev) => !prev)}
                      className="pressable rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 text-[13px] font-medium text-slate-200 transition-[background-color] duration-150 ease-out hover:bg-white/10"
                    >
                      {playDesktopDemo ? "静态画面" : "播放 2× 动画"}
                    </button>
                  </div>
                  <img
                    src={
                      playDesktopDemo
                        ? "/assets/desktop-demo.webp"
                        : "/assets/desktop-demo-poster.webp"
                    }
                    alt="Freehand 桌面应用运行演示：在 textkit 项目中请求添加 word_count 函数与测试，GPT-6-astra 阅读代码并运行测试报告 12 个测试全部通过"
                    width={1600}
                    height={1075}
                    loading="lazy"
                    className="content-image h-auto w-full rounded-lg bg-[#f8f9fa]"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-[var(--ink-muted)]">
                  桌面端（Beta）将文件树、Git 差异与集成终端并排放在对话旁，与命令行共用全部会话。
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 章节六：全模型生态、安全模型、AgentOpt 与引用 */}
        <section className="below-fold-section space-y-16 border-t border-[var(--border-subtle)] py-16 sm:py-20">
          {/* 模型与服务商 */}
          <div className="space-y-6">
            <div>
              <h2 className="section-h2">连接主流模型与统一网关</h2>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
                支持 OpenAI、Anthropic、GitHub Copilot、Amazon Bedrock、Azure OpenAI、Google Vertex
                AI 与任意兼容接口；在会话中随时使用{" "}
                <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-sm">
                  /model
                </code>{" "}
                热切换模型并自动转换会话格式。
              </p>
            </div>

            <ResponsiveTable
              caption="支持的模型服务商与登录方式"
              hideCaptionVisually
              headers={["服务商", "登录 / 配置方式", "说明"]}
              rows={PROVIDERS_LIST.map((p) => [
                p.name,
                <code key={`${p.name}-m`} className="font-mono text-sm">
                  {p.method}
                </code>,
                p.note,
              ])}
            />
          </div>

          {/* 安全模型（无花哨卡片套娃，直叙透明边界） */}
          <div className="grid gap-8 border-t border-[var(--border-subtle)] pt-14 lg:grid-cols-12">
            <div className="max-w-[65ch] lg:col-span-5">
              <h2 className="section-h2">边界画在外面，边界之内交给模型</h2>
              <p className="mt-3 leading-relaxed text-[var(--ink-secondary)]">
                Freehand 处于 Alpha
                阶段，没有内置沙箱或命令确认弹窗。把安全边界设在容器或虚拟机外面，边界之内让模型高效运行。
              </p>
              <div className="mt-5">
                <a
                  href="/docs/security"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/docs/security");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] hover:underline"
                >
                  <span>查看安全模型与 Docker 隔离配置</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <ul className="space-y-3 border-t border-[var(--border-subtle)] pt-5 text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <li>命令直接以你的用户身份执行，可访问当前账号的文件、网络与环境变量。</li>
              <li>
                处理不可信代码库或需要无人值守运行时，请使用官方 Dockerfile
                在容器或虚拟机中隔离执行。
              </li>
              <li>
                仓库内的 AGENTS.md 与项目技能仅在你明确信任该文件夹后才会加载；支持 pre_bash
                钩子与敏感变量过滤。
              </li>
              <li>无任何遥测数据上报，所有本地凭证与会话历史仅保存在你的设备中。</li>
            </ul>
          </div>

          {/* AgentOpt 系列 */}
          <div className="space-y-6 border-t border-[var(--border-subtle)] pt-14">
            <div>
              <h2 className="section-h2">微软研究院 AgentOpt 研究系列</h2>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-[var(--ink-secondary)]">
                Freehand 是 AgentOpt 开源研究矩阵的最新成员，专注于智能体运行框架层面的极简主义。
              </p>
            </div>
            <ResponsiveTable
              caption="AgentOpt 系列项目全览"
              hideCaptionVisually
              headers={["项目", "研究定位", "外部链接"]}
              rows={AGENTOPT_SERIES.map((item) => [
                item.name,
                item.desc,
                <span key={item.name} className="inline-flex flex-wrap gap-4 text-sm font-medium">
                  <a
                    href={item.arxiv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent-blue)] hover:underline"
                  >
                    arXiv
                  </a>
                  <a
                    href={item.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-primary)] hover:underline"
                  >
                    GitHub
                  </a>
                  <a
                    href={item.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent-brand)] hover:underline"
                  >
                    主页
                  </a>
                </span>,
              ])}
            />
          </div>

          {/* FAQ 与 BibTeX */}
          <div className="grid gap-10 border-t border-[var(--border-subtle)] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="section-h2">常见问题</h2>
              <div className="mwg-accordion mt-4 border-t border-[var(--border-subtle)]">
                {FAQ_ITEMS.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <div className="pb-4 pl-6 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="section-h2">引用论文</h2>
                <button
                  type="button"
                  onClick={handleCopyBib}
                  className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] ps-2.5 pe-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] transition-[background-color,border-color] duration-150 ease-out hover:bg-[var(--bg-elevated)]"
                >
                  <span className="grid place-items-center" aria-hidden="true">
                    <Copy
                      className={`size-4 ${ICON_LAYER} ${copiedBib ? ICON_HIDDEN : ICON_SHOWN}`}
                    />
                    <Check
                      className={`size-4 text-[var(--accent-emerald)] ${ICON_LAYER} ${copiedBib ? ICON_SHOWN : ICON_HIDDEN}`}
                    />
                  </span>
                  <span>{copiedBib ? "已复制" : "复制引用"}</span>
                </button>
              </div>
              <div className="mt-5">
                <CodeBlock lang="bibtex" code={BIBTEX_CITATION} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
