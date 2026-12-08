export interface BenchmarkRow {
  id: string;
  benchmark: string;
  model: string;
  freehandScore: number;
  freehandCost: number;
  baselineName: string;
  baselineScore: number;
  baselineCost: number;
}

export const HERO_METRICS = [
  {
    label: "五项基准平均得分",
    value: "63.2%",
    delta: "+5.1 个百分点",
    detail: "超越第一方 Harness、OpenCode、Pi 与 DeepSeek Harness",
  },
  {
    label: "单任务平均成本",
    value: "$3.23",
    delta: "降本 49%",
    detail: "无需 20+ 预设工具定义与冗余提示词消耗",
  },
  {
    label: "归一化平均耗时",
    value: "31.7 分钟",
    delta: "提速 17% 至 62%",
    detail: "同机器同 API 端点受控并行重跑结果",
  },
  {
    label: "初始运行说明",
    value: "0.35K",
    delta: "仅 1 个 bash 工具",
    detail: "约 200 词纯描述性环境说明，模型自主决定一切",
  },
] as const;

export const FRONTIER_BENCHMARKS: BenchmarkRow[] = [
  {
    id: "tb4-gpt",
    benchmark: "Terminal-Bench 4",
    model: "GPT-6-astra",
    freehandScore: 57.1,
    freehandCost: 3.12,
    baselineName: "Codex",
    baselineScore: 54.6,
    baselineCost: 5.88,
  },
  {
    id: "tb4-claude",
    benchmark: "Terminal-Bench 4",
    model: "Claude Opus 5.5",
    freehandScore: 61.9,
    freehandCost: 3.38,
    baselineName: "Claude Code",
    baselineScore: 54.9,
    baselineCost: 4.91,
  },
  {
    id: "tb4-gemini",
    benchmark: "Terminal-Bench 4",
    model: "Gemini 4 Carbon",
    freehandScore: 57.1,
    freehandCost: 8.76,
    baselineName: "Gemini CLI",
    baselineScore: 49.5,
    baselineCost: 13.72,
  },
  {
    id: "tbs-gpt",
    benchmark: "Terminal-Bench Science",
    model: "GPT-6-astra",
    freehandScore: 63.8,
    freehandCost: 7.71,
    baselineName: "Codex",
    baselineScore: 58.1,
    baselineCost: 12.99,
  },
  {
    id: "tbs-claude",
    benchmark: "Terminal-Bench Science",
    model: "Claude Opus 5.5",
    freehandScore: 55.2,
    freehandCost: 8.16,
    baselineName: "Claude Code",
    baselineScore: 54.3,
    baselineCost: 12.86,
  },
  {
    id: "ale-gpt",
    benchmark: "Agents' Last Exam",
    model: "GPT-6-astra",
    freehandScore: 67.5,
    freehandCost: 1.92,
    baselineName: "Codex",
    baselineScore: 63.6,
    baselineCost: 4.45,
  },
  {
    id: "ale-claude",
    benchmark: "Agents' Last Exam",
    model: "Claude Opus 5.5",
    freehandScore: 66.5,
    freehandCost: 1.16,
    baselineName: "Claude Code",
    baselineScore: 62.2,
    baselineCost: 2.29,
  },
  {
    id: "osw-gpt",
    benchmark: "OSWorld 2.1",
    model: "GPT-6-astra",
    freehandScore: 76.2,
    freehandCost: 3.96,
    baselineName: "Codex",
    baselineScore: 68.3,
    baselineCost: 14.94,
  },
  {
    id: "osw-claude",
    benchmark: "OSWorld 2.1",
    model: "Claude Opus 5.5",
    freehandScore: 80.1,
    freehandCost: 2.09,
    baselineName: "Claude Code",
    baselineScore: 74.9,
    baselineCost: 7.49,
  },
  {
    id: "auto-gpt",
    benchmark: "AutomationBench",
    model: "GPT-6-astra",
    freehandScore: 49.5,
    freehandCost: 0.56,
    baselineName: "Codex",
    baselineScore: 44.8,
    baselineCost: 0.89,
  },
  {
    id: "auto-claude",
    benchmark: "AutomationBench",
    model: "Claude Opus 5.5",
    freehandScore: 54.4,
    freehandCost: 0.19,
    baselineName: "Claude Code",
    baselineScore: 47.9,
    baselineCost: 0.27,
  },
];

export const WEAKER_MODEL_REVERSAL = [
  {
    model: "GPT-6 Sol",
    benchmark: "Terminal-Bench 4",
    freehandScore: "29.2%",
    baselineName: "Codex",
    baselineScore: "34.9%",
    note: "在弱模型上，预设规则与脚手架仍能起到“拐杖”作用",
  },
  {
    model: "Claude Sonnet 5.5",
    benchmark: "Terminal-Bench 4",
    freehandScore: "34.9%",
    baselineName: "Claude Code",
    baselineScore: "41.6%",
    note: "第一方固定工作流更适合中等能力模型",
  },
  {
    model: "DeepSeek V4.1 Flash",
    benchmark: "Terminal-Bench 4",
    freehandScore: "23.8%",
    baselineName: "DeepSeek Harness",
    baselineScore: "28.9%",
    note: "Freehand 专为具备自主规划能力的前沿模型设计",
  },
] as const;

export const PHILOSOPHY_COMPARISON = [
  {
    decision: "怎样着手任务（策略）",
    typical: "长系统提示词里的规则、工作流与运行时提醒",
    freehand: "约 200 词纯描述性的运行环境说明，不立规则",
  },
  {
    decision: "用什么工具（执行）",
    typical: "20 至 40 个预先设计的专用工具与复杂 Schema",
    freehand: "仅 1 个 bash 工具，模型按任务需要自行构造工具",
  },
  {
    decision: "命令执行多久（执行）",
    typical: "固定的超时阈值和轮询间隔",
    freehand: "模型为每条命令自定超时，也可把长任务放到后台",
  },
  {
    decision: "上下文里留什么（记忆）",
    typical: "到达固定 token 阈值时触发自动压缩",
    freehand: "模型在运行时动态裁剪与管理自己的上下文",
  },
] as const;

export const PROVIDERS_LIST = [
  {
    name: "OpenAI（默认）",
    method: "freehand login（ChatGPT Plus / Pro 订阅）或 freehand login openai（API Key）",
    note: "默认走 Responses API，支持 WebSocket 中途转向（mid-turn steering）",
  },
  {
    name: "Anthropic",
    method: "freehand login anthropic，然后 freehand --provider anthropic",
    note: "Claude 模型需使用 API Key（不支持消费级订阅账号）",
  },
  {
    name: "GitHub Copilot（实验性）",
    method: "安装可选 SDK（freehand-ai[copilot]），运行 freehand login copilot",
    note: "通过官方 Copilot SDK（microsoft-copilot-sdk）设备码授权接入",
  },
  {
    name: "Amazon Bedrock",
    method: "freehand login bedrock（Claude）或 freehand login bedrock-openai",
    note: "配置 Bedrock API Key 与目标 AWS 区域即可使用",
  },
  {
    name: "Azure OpenAI / Microsoft Foundry",
    method: "freehand login azure 或 freehand login azure-claude",
    note: "提供 API Key、Resource 名称及 Deployment 名称",
  },
  {
    name: "Google Vertex AI",
    method: "pip install 'freehand-ai[vertex]' 与 gcloud auth application-default login",
    note: "运行 freehand login vertex（Gemini）或 vertex-claude 并指定项目",
  },
  {
    name: "OpenAI 兼容接口",
    method: "freehand --provider openai-chat --api-base <url> --api-key-env <VAR>",
    note: "适配 OpenRouter、vLLM、Ollama、SGLang 等本地或云端服务",
  },
  {
    name: "统一网关（如 LiteLLM）",
    method: "在 ~/.freehand/config.json 中配置 gateway 对象",
    note: "一个 Key 同时访问 GPT、Claude、Gemini，并支持账号绑定保持缓存",
  },
] as const;

export const AGENTOPT_SERIES = [
  {
    name: "SkillLens",
    desc: "研究模型生成的技能为何有用：从经验、提炼到使用",
    arxiv: "https://arxiv.org/abs/2605.23899",
    code: "https://github.com/microsoft/SkillLens",
    page: "https://microsoft.github.io/SkillLens/",
  },
  {
    name: "SkillOpt",
    desc: "为冻结的智能体训练可复用的自然语言技能",
    arxiv: "https://arxiv.org/abs/2605.23904",
    code: "https://github.com/microsoft/SkillOpt",
    page: "https://microsoft.github.io/SkillOpt/",
  },
  {
    name: "Resource2Skill",
    desc: "把人类创作的教程等资源提炼成可执行的智能体技能",
    arxiv: "https://arxiv.org/abs/2606.29538",
    code: "https://github.com/microsoft/Resource2Skill",
    page: "https://microsoft.github.io/Resource2Skill/",
  },
  {
    name: "EnvOpt",
    desc: "构建智能体训练所需的环境",
    arxiv: "https://arxiv.org/abs/2611.41901",
    code: "https://github.com/microsoft/EnvOpt",
    page: "https://microsoft.github.io/EnvOpt/",
  },
  {
    name: "EvalOpt",
    desc: "基于人类反馈，为开放式任务进化评估器",
    arxiv: "https://arxiv.org/abs/2612.02431",
    code: "https://github.com/microsoft/EvalOpt",
    page: "https://microsoft.github.io/EvalOpt/",
  },
  {
    name: "Freehand（本项目）",
    desc: "把决定权交给模型的智能体运行框架",
    arxiv: "https://arxiv.org/abs/2612.02442",
    code: "https://github.com/microsoft/FreeHand",
    page: "https://microsoft.github.io/FreeHand/",
  },
] as const;

export const BIBTEX_CITATION = `@article{zeng2026freehand,
  title  = {Freehand: The Bitter Lesson Comes to Agent Harnesses},
  author = {Zeng, Zezi and Zhao, Yuke and Tian, Muzhao and Yang, Yifan and Dai, Qi and Liu, Bei and Qiu, Kai
            and Zhuang, Bohan and Zhu, Jihua and Luo, Chong},
  journal = {arXiv preprint arXiv:2612.02442},
  year   = {2026}
}`;

export interface CrossoverPoint {
  id: string;
  model: string;
  tier: "weaker" | "frontier";
  baselineName: string;
  baselineScore: number;
  freehandScore: number;
  insight: string;
}

export const CROSSOVER_DATA: CrossoverPoint[] = [
  {
    id: "gpt6-sol",
    model: "GPT-6 Sol",
    tier: "weaker",
    baselineName: "Codex",
    baselineScore: 34.9,
    freehandScore: 29.2,
    insight: "在较小模型上，Codex 预设步骤提供了有效拐杖，领先 Freehand 5.7 分。",
  },
  {
    id: "sonnet-55",
    model: "Claude Sonnet 5.5",
    tier: "weaker",
    baselineName: "Claude Code",
    baselineScore: 41.6,
    freehandScore: 34.9,
    insight: "中等模型仍依赖预设工具流与系统提示，Claude Code 领先 6.7 分。",
  },
  {
    id: "deepseek-flash",
    model: "DeepSeek V4.1 Flash",
    tier: "weaker",
    baselineName: "DeepSeek Harness",
    baselineScore: 28.9,
    freehandScore: 23.8,
    insight: "轻量模型自主规划能力有限，第一方框架领先 5.1 分。",
  },
  {
    id: "gpt6-astra",
    model: "GPT-6-astra",
    tier: "frontier",
    baselineName: "Codex",
    baselineScore: 54.6,
    freehandScore: 57.1,
    insight: "跨越能力阈值后，撤掉多余工具与规则，Freehand 反超 2.5 分且成本近乎减半。",
  },
  {
    id: "opus-55",
    model: "Claude Opus 5.5",
    tier: "frontier",
    baselineName: "Claude Code",
    baselineScore: 54.9,
    freehandScore: 61.9,
    insight: "前沿模型自主决定脚本策略与上下文裁剪，Freehand 大幅反超 7.0 分。",
  },
  {
    id: "gemini-carbon",
    model: "Gemini 4 Carbon",
    tier: "frontier",
    baselineName: "Gemini CLI",
    baselineScore: 49.5,
    freehandScore: 57.1,
    insight: "摆脱固定工作流束缚后，Gemini 4 Carbon 在 Freehand 上高出 7.6 分。",
  },
];

export interface CaseStudy {
  id: string;
  tabLabel: string;
  headline: string;
  taskMeta: string;
  summary: string;
  reason: string;
  baseline: {
    name: string;
    primaryMetric: string;
    cost: string;
    costRatio: number;
    details: string[];
    outcome: string;
  };
  freehand: {
    name: string;
    primaryMetric: string;
    cost: string;
    costRatio: number;
    details: string[];
    outcome: string;
    savingsBadge: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-gui",
    tabLabel: "GUI 批处理脚本",
    headline: "一次点击一次调用，还是直接写一段脚本",
    taskMeta: "OSWorld 2.1 · Task 065 · GPT-6-astra",
    summary:
      "桌面应用中预订两张火车票。使用 20 多个专用 GUI 工具的 Codex，仅 3 个操作就要消耗 9 次工具调用（点击、截屏、读图各自独立调用）。",
    reason:
      "Freehand 直接用 bash 编写 Python 脚本批量完成点击与输入，并在脚本内顺手删掉过期截图，避免上下文被历史图片塞爆。",
    baseline: {
      name: "Codex（20+ GUI 工具）",
      primaryMetric: "430 次调用 · 76 分钟",
      cost: "$57.45",
      costRatio: 100,
      details: ["消耗 50.7M tokens", "430 次往返调用"],
      outcome: "最终超时，未能完成订票",
    },
    freehand: {
      name: "Freehand（1 个 bash 工具）",
      primaryMetric: "139 次调用 · 21 分钟",
      cost: "$9.95",
      costRatio: 17.3,
      details: ["仅消耗 2.86M tokens", "批量执行 316 个 GUI 动作"],
      outcome: "成功预订两张车票",
      savingsBadge: "费用节省 83%",
    },
  },
  {
    id: "case-pdf",
    tabLabel: "大文件按需检索",
    headline: "整份财报塞进上下文，还是只检索关键行",
    taskMeta: "Agents' Last Exam · sec_10k_financial_parsing",
    summary:
      "从上百份上市公司 PDF 财报中提取结构化财务指标。OpenCode 的 read 工具在第 3 轮直接把整份 78 页 PDF 塞入上下文，此后每一轮都在重复发送。",
    reason:
      "Freehand 先在磁盘上把 PDF 批量转成纯文本，再用 grep 只抽取匹配的财务条目，将上下文峰值压在 73K tokens 以内。",
    baseline: {
      name: "OpenCode（read 工具）",
      primaryMetric: "44 次调用 · 260K 上下文峰值",
      cost: "$13.09",
      costRatio: 100,
      details: ["9.09M 输入 tokens", "最终得分 0.914"],
      outcome: "上下文膨胀至 260K tokens",
    },
    freehand: {
      name: "Freehand（转文本 + grep）",
      primaryMetric: "27 次调用 · <73K 上下文峰值",
      cost: "$2.66",
      costRatio: 20.3,
      details: ["1.16M 输入 tokens", "最终得分 0.915"],
      outcome: "同等高分，开销仅为五分之一",
      savingsBadge: "费用节省 80%",
    },
  },
  {
    id: "case-timeout",
    tabLabel: "自定命令超时",
    headline: "固定 30 秒超时死循环，还是模型自定等待时长",
    taskMeta: "Terminal-Bench 4 · ctr-optimization",
    summary:
      "任务需要等待长时间模型训练收敛。mini-swe-agent 同样只用 bash，但框架硬编码的 30 秒超时不断打断长任务，迫使模型陷入休眠轮询。",
    reason:
      "Freehand 允许模型在调用 bash 时自行声明 timeout_s。模型预估任务耗时后直接设定 24 分钟等待，一步到位完成训练检查。",
    baseline: {
      name: "mini-swe-agent（固定 30s 超时）",
      primaryMetric: "403 次调用 · 334 轮轮询",
      cost: "$70.77",
      costRatio: 100,
      details: ["60.32M tokens 空转", "反复 sleep 29s 检查进度"],
      outcome: "大量 Token 浪费在无意义轮询上",
    },
    freehand: {
      name: "Freehand（模型自定超时）",
      primaryMetric: "42 次调用 · 单次等待 24 分钟",
      cost: "$2.28",
      costRatio: 3.2,
      details: ["仅 0.72M tokens", "零无效轮询步数"],
      outcome: "直接完成收敛验证",
      savingsBadge: "费用节省 97%",
    },
  },
  {
    id: "case-refusal",
    tabLabel: "极简提示词防误拒",
    headline: "同样的科研任务，差在一段系统提示词",
    taskMeta: "Agents' Last Exam · zdock",
    summary:
      "这是一项完全良性的结构生物学任务：对公开 PDB 蛋白结构上的 10 个对接姿态做几何打分与排序。仅将系统提示词换成 3,000 多词的 Codex 提示词，模型就会首轮拒绝。",
    reason:
      "长系统提示词中的过度规则会放大模型的误判边界（即便不含任何生物安全条款）。Freehand 仅保留约 200 词纯环境说明，10 次测试全部顺利完成。",
    baseline: {
      name: "替换 3,000+ 词 Codex 提示词",
      primaryMetric: "0 / 10 通过",
      cost: "首轮误拒",
      costRatio: 100,
      details: ["触发蛋白对接相关误判拒答", "10 次运行全部拒绝执行"],
      outcome: "良性学术任务无法开展",
    },
    freehand: {
      name: "Freehand 约 200 词环境说明",
      primaryMetric: "10 / 10 全部通过",
      cost: "5 轮完成",
      costRatio: 15,
      details: ["零额外规则干扰", "平均 5 次调用完成几何打分与排序"],
      outcome: "稳定完成全部 10 次独立运行",
      savingsBadge: "通过率 100%",
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: "为什么 Freehand 只给模型一个 bash 工具，而不是像其他框架那样预设 20 多个工具？",
    a: "主流框架预设了文件读写、搜索、补丁等几十个工具及冗长指令，这在弱模型上是辅助，但在前沿模型上反而限制了表达空间并消耗大量上下文。前沿模型已经非常擅长在 shell 中组合 grep、rg、sed、python、git 等原生工具按需完成任务，因此只保留一个 bash 工具不仅得分更高（平均 +5.1pp），还省下了 49% 的成本。",
  },
  {
    q: "模型如何自行管理上下文？如果我仍想要自动压缩怎么办？",
    a: "每轮结束后，Freehand 会向模型返回一块精确的计量表：当前上下文大小、token 消耗（含缓存命中比例）、费用以及已用时间。模型可以自主裁剪历史或决定把输出存成临时文件再读取。如果你偏好传统方式，依然可以在 Settings → Context 或 config.json 中开启可选的自动压缩（默认关闭，改写自 pi）。",
  },
  {
    q: "Freehand 有内置沙箱或命令确认弹窗吗？安全吗？",
    a: "没有。Freehand 明确采用“外划边界、内交模型”的安全模型：命令直接以你的用户权限执行，没有任何确认弹窗。如果你要处理不可信仓库或执行无人值守任务，请务必使用容器或虚拟机（详见文档的“安全模型与容器隔离”章节）。",
  },
  {
    q: "支持 Windows 系统吗？",
    a: "目前原生支持 macOS（Apple Silicon 与 Intel）和 Linux（x64）。在 Windows 上，命令行与 Web 界面可在 WSL2 的 Linux 环境中顺畅运行；原生 Windows 支持（coming soon）正在开发中。",
  },
  {
    q: "使用小模型或中等模型时，为什么不推荐 Freehand？",
    a: "我们在 Terminal-Bench 4 上的对照实验表明，当切换为 GPT-6 Sol、Claude Sonnet 5.5 或 DeepSeek V4.1 Flash 时，各自的第一方框架得分更高。只有当前沿模型具备足够强的规划与自控能力时，放权给模型才会带来收益。",
  },
] as const;
