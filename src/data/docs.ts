export type DocBlock =
  | { type: "paragraph"; text: string }
  | {
      type: "callout";
      tone: "info" | "warning" | "tip";
      title: string;
      text: string;
    }
  | { type: "code"; lang: string; code: string; caption?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    };

export interface DocSection {
  id: string;
  heading: string;
  blocks: DocBlock[];
}

export interface DocPageData {
  slug: string;
  group: "入门指南" | "界面与配置" | "评测、安全与集成";
  title: string;
  description: string;
  sections: DocSection[];
}

export const DOC_GROUPS: DocPageData["group"][] = ["入门指南", "界面与配置", "评测、安全与集成"];

export const DOC_PAGES: DocPageData[] = [
  {
    slug: "overview",
    group: "入门指南",
    title: "概览与设计理念",
    description:
      "理解 Freehand 的核心哲学：把决定权交给模型（The Bitter Lesson Comes to Agent Harnesses）。",
    sections: [
      {
        id: "bitter-lesson",
        heading: "苦涩的教训与智能体运行框架",
        blocks: [
          {
            type: "paragraph",
            text: "“苦涩的教训”（The Bitter Lesson）指出：人为写进 AI 系统的知识起初有用，但最终总会被更通用的方法超越。主流的智能体运行框架（Agent Harness）在模型看到任务之前，就替它做了大量决定：冗长的系统提示词规定了如何着手任务，20 多个预设工具与固定超时规定了如何行动，而固定阈值的自动压缩则替它决定了应该记住什么。",
          },
          {
            type: "paragraph",
            text: "对较弱的模型来说，这些预设是“拐杖”；对前沿模型来说，它们变成了“牢笼”。Freehand 只遵循一条规则：给模型一个 shell、它自己的记忆和一块计量表，其余一切由它自己决定。",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Alpha 阶段与适用边界",
            text: "Freehand 专为具备强规划能力的前沿模型设计；在弱模型上，传统第一方 Harness 依然表现更好。此外，Freehand 没有内置沙箱，模型执行的命令拥有你的全部权限且不会事先询问。",
          },
        ],
      },
      {
        id: "three-things",
        heading: "只给前沿模型三样东西",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "一段约 200 词（约 0.35K tokens）的纯描述性运行环境说明：只说明环境里有什么，不立繁琐规则。",
              "唯一一个 bash 工具：模型自己决定命令内容、组合系统工具，并为每条命令自主设定超时或放入后台运行。",
              "运行时的自我记忆与计量表：每轮结束后，模型会看到自己的上下文大小、token 消耗（含缓存命中份额）、费用和已用时间，并动态管理上下文。",
            ],
          },
          {
            type: "table",
            caption: "传统运行框架与 Freehand 的核心决策对比",
            headers: ["决策维度", "常见 Harness", "Freehand"],
            rows: [
              [
                "怎样着手任务（策略）",
                "长系统提示词里的规则、工作流与提醒",
                "纯描述性的运行说明，不立规则",
              ],
              [
                "用什么工具（执行）",
                "几十个预设工具与复杂参数 Schema",
                "一个 bash 工具，模型按任务需要自己构造",
              ],
              [
                "命令执行多久（执行）",
                "固定的超时和轮询间隔",
                "模型为每条命令设定超时，也可把任务放到后台",
              ],
              [
                "上下文里留什么（记忆）",
                "到达固定阈值自动触发压缩",
                "模型在运行时动态管理自己的上下文",
              ],
            ],
          },
        ],
      },
      {
        id: "human-facing",
        heading: "面向模型极简，面向人极完整",
        blocks: [
          {
            type: "paragraph",
            text: "面向模型的一侧刻意保持到极小（0.35K tokens + 1 个工具），而面向人类的一侧则保持完整与现代体验：包含桌面应用（Beta）、浏览器界面（freehand web）、终端交互界面以及编辑器 ACP v1 协议服务端（freehand acp）。",
          },
          {
            type: "list",
            items: [
              "流式 Markdown 渲染与实时工具输出展示",
              "随时中断（Interrupt）及运行中转向（Mid-turn steering）",
              "本地会话持久化、分支恢复（--resume / -c）与导出独立 HTML 页面",
              "基于每轮工作区快照的逐轮撤销（/undo）",
              "会话内随时通过 /model 切换模型与服务商，实时显示费用与上下文用量",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "install",
    group: "入门指南",
    title: "安装与快速开始",
    description: "在 macOS、Linux 或 Windows WSL2 上安装 Freehand，并启动你的第一个交互会话。",
    sections: [
      {
        id: "platforms",
        heading: "支持平台",
        blocks: [
          {
            type: "paragraph",
            text: "原生支持 macOS（Apple Silicon 与 Intel）和 Linux（x64）。在 Windows 上，命令行与 Web 界面可在 WSL2 的 Linux 环境中稳定运行；原生 Windows 支持（coming soon）正在推进中。",
          },
        ],
      },
      {
        id: "quick-install",
        heading: "一键安装与 PyPI 安装",
        blocks: [
          {
            type: "paragraph",
            text: "在 macOS 或 Linux 终端中运行官方安装脚本。如果系统尚未安装 uv，脚本会自动安装 uv，随后安装 Freehand 及其自带的 Python 3.12 环境：",
          },
          {
            type: "code",
            lang: "bash",
            caption: "官方一键安装脚本",
            code: "curl -LsSf https://raw.githubusercontent.com/microsoft/FreeHand/main/install.sh | sh",
          },
          {
            type: "paragraph",
            text: "也可以直接从 PyPI 安装（需要 Python 3.10+）或使用已有的 uv 工具链：",
          },
          {
            type: "code",
            lang: "bash",
            caption: "使用 pip 或 uv 安装 / 升级",
            code: `# 从 PyPI 安装
pip install freehand-ai

# 或通过 uv tool 安装
uv tool install freehand-ai

# 或从 GitHub 主分支安装
uv tool install --python 3.12 git+https://github.com/microsoft/FreeHand

# 日常升级
freehand update`,
          },
        ],
      },
      {
        id: "first-run",
        heading: "登录与启动首次会话",
        blocks: [
          {
            type: "code",
            lang: "bash",
            caption: "终端快速上手",
            code: `freehand login                       # 使用 ChatGPT Plus / Pro 订阅登录
# 或使用 API Key：freehand login openai | anthropic

cd your/project
freehand                             # 在当前目录开启交互会话
freehand -c                          # 继续当前目录的上一次会话
freehand -p "fix the failing test"   # 无界面运行：过程走 stderr，总结走 stdout
freehand web                         # 在浏览器中打开同一套本地会话`,
          },
        ],
      },
      {
        id: "local-dev",
        heading: "从源码参与开发",
        blocks: [
          {
            type: "code",
            lang: "bash",
            caption: "克隆仓库并运行静态检查与测试",
            code: `git clone https://github.com/microsoft/FreeHand.git && cd FreeHand
uv sync --extra dev
uv run pyflakes src tests
uv run pytest -q`,
          },
        ],
      },
    ],
  },
  {
    slug: "usage",
    group: "入门指南",
    title: "终端与 CLI 命令参考",
    description: "覆盖 freehand 全部子命令、无界面管道模式（Headless）以及交互式斜杠命令。",
    sections: [
      {
        id: "cli-commands",
        heading: "常用 CLI 子命令",
        blocks: [
          {
            type: "code",
            lang: "bash",
            caption: "核心命令清单",
            code: `freehand login            # 使用 ChatGPT 订阅登录（Plus/Pro）
freehand login anthropic  # 保存 Anthropic API key（交互式无回显输入）
freehand status           # 查看当前已保存的凭据状态
freehand check            # 发送小型实时探测请求，端到端验证登录可用性
freehand models           # 列出可用模型（--provider 指定服务商，--sync 同步目录）
freehand skills           # 查看当前会话可发现的技能列表
freehand mcp              # 管理 MCP 服务器（list / add --persistent / remove）
freehand sessions         # 会话管理（--all、sessions export <id> -o page.html、rm）
freehand stats            # 统计近 7 天 token 用量，并与本机 Codex / Claude Code 对比
freehand doctor           # 离线环境与安全自检（不发起任何 API 请求）
freehand gc               # 清理 ~/.freehand 磁盘空间（--days 30, --dry-run）
freehand acp              # 启动基于 stdio 的 ACP v1 服务（供编辑器集成）
freehand web              # 启动本地 Web 工作台`,
          },
        ],
      },
      {
        id: "headless",
        heading: "无界面与管道模式（-p / --json）",
        blocks: [
          {
            type: "paragraph",
            text: "在 CI 脚本或自动化流程中，可以使用 -p 传入一次性任务：执行过程输出到 stderr，最终结果输出到 stdout，方便与 Unix 管道结合。",
          },
          {
            type: "code",
            lang: "bash",
            caption: "无界面批处理示例",
            code: `freehand -p "修复失败的单元测试"
freehand -p "审查本次改动" --json            # 每行输出一个 JSON 事件
freehand -c -p "现在顺便补充集成测试"        # 接着上一轮会话继续无界面运行
git diff | freehand -p -                     # 从标准输入读取任务内容`,
          },
        ],
      },
      {
        id: "slash-commands",
        heading: "交互式斜杠命令",
        blocks: [
          {
            type: "table",
            caption: "会话内常用斜杠命令",
            headers: ["命令", "作用", "说明"],
            rows: [
              ["/model", "切换当前模型与服务商", "支持热切换并自动转换会话格式"],
              ["/effort", "调整推理强度", "可选 low / medium / high / xhigh / max"],
              ["/undo", "撤销上一轮文件修改", "从每轮工作区快照恢复，不含 .gitignore 或 >1MB 文件"],
              ["/login", "重新打开登录与凭据向导", "随时切换 ChatGPT、API Key 或网关"],
              ["/theme", "切换终端界面主题", "写入 ~/.freehand/config.json"],
              ["/thinking", "切换思考过程显示", "控制是否在界面折叠或展开推理内容"],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "desktop",
    group: "界面与配置",
    title: "桌面应用与 Web 工作台",
    description:
      "探索 Freehand Web UI 与 Electron 桌面应用（Beta），包括工作台面板、Git Worktree 与集成终端。",
    sections: [
      {
        id: "shared-ui",
        heading: "一致的浏览器与桌面体验",
        blocks: [
          {
            type: "paragraph",
            text: "桌面应用（Beta）与浏览器界面（freehand web）共用同一套本地前端与会话存储：文件树、Git 改动、Web 预览与集成终端并排显示在对话旁。在一端开启的会话可以在另一端（甚至终端 CLI 中）无缝继续。所有面板只服务于人，不会给模型增加额外工具或修改提示词。",
          },
          {
            type: "callout",
            tone: "info",
            title: "macOS 未签名预览版首次启动",
            text: "GitHub Releases 提供 macOS（.dmg/.zip）与 Linux（.AppImage/.deb/.rpm）预览安装包。macOS 用户拖入 Applications 后，首次打开前请先运行一次 xattr -cr /Applications/Freehand.app 解除系统隔离属性。",
          },
          {
            type: "code",
            lang: "bash",
            caption: "从源码构建或运行桌面应用（需 Node 22.12+）",
            code: `git clone https://github.com/microsoft/FreeHand.git && cd FreeHand/desktop
npm install
npm run app        # 构建 desktop/dist/mac-arm64/Freehand.app
# 或 npm start 直接运行开发版`,
          },
        ],
      },
      {
        id: "workbench-features",
        heading: "工作台能力与安全边界",
        blocks: [
          {
            type: "table",
            caption: "桌面端与 Web 工作台功能矩阵",
            headers: ["模块", "能力与设计边界"],
            rows: [
              [
                "侧边栏导航",
                "包含 New conversation、Search（Cmd/Ctrl-K）、Activity（运行中/已完成/未读）、Pinned、Conversations 与 Projects。",
              ],
              [
                "Branches & Worktrees",
                "支持在 ~/.freehand/worktrees/ 创建隔离分支与工作树；绝不强制删除脏 worktree。",
              ],
              [
                "Git 与 Diff 审阅",
                "查看工作区/暂存区差异、按文件暂存、提交、Fast-forward 拉取（不提供 force push），可将 Diff 行引用插入输入框草稿。",
              ],
              [
                "集成终端（Cmd/Ctrl-J）",
                "独立 PTY 多标签页，支持 Ctrl-C 与粘贴；终端输出绝不会自动发送给模型。",
              ],
              [
                "内联只读预览",
                "支持图片（≤4MB）、Markdown（源码/渲染）、UTF-8 文本（≤2MB）、PDF（≤30MB）、CSV/TSV。HTML 与 SVG 仅以源码展示，永不执行。",
              ],
              [
                "交互快捷键",
                "Enter 发送（工作时实时转向）；Cmd/Ctrl-Enter 排队后续追问；Shift-Enter 换行。",
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "config",
    group: "界面与配置",
    title: "配置与目录结构",
    description: "了解 ~/.freehand/ 目录布局以及 config.json 支持的完整配置字段。",
    sections: [
      {
        id: "home-layout",
        heading: "数据目录布局（~/.freehand/）",
        blocks: [
          {
            type: "paragraph",
            text: "Freehand 将所有本地状态保存在 ~/.freehand/（或通过环境变量 $FREEHAND_HOME 指定自定义路径）：",
          },
          {
            type: "table",
            caption: "FREEHAND_HOME 目录文件说明",
            headers: ["路径", "内容与用途"],
            rows: [
              ["config.json", "全局设置：新会话默认模型、超时、网关、MCP 服务器与外观偏好"],
              ["auth.json", "凭据文件（权限 0600）：ChatGPT 登录态与 API Key"],
              ["AGENTS.md", "全局自定义指令，在每次会话开始时提供给模型"],
              ["skills/", "用户级技能目录"],
              ["sessions/", "按目录存放的会话历史与快照（纯文本）"],
              ["workspaces/", "无项目（No project）会话的持久化工作目录"],
              ["models.json", "缓存的模型列表与上下文窗口大小"],
            ],
          },
        ],
      },
      {
        id: "config-json",
        heading: "config.json 核心配置项",
        blocks: [
          {
            type: "paragraph",
            text: "config.json 是一个标准 JSON 对象，所有字段均为可选。若文件格式不合法，Freehand 启动时会精确提示错误行号与列号并停止，绝不会覆盖或重置你的配置文件。",
          },
          {
            type: "table",
            caption: "模型、网络与执行相关常用配置字段",
            headers: ["键名", "可选值 / 类型", "默认值", "含义"],
            rows: [
              [
                "provider",
                "openai-responses / anthropic / openai-chat",
                "openai-responses",
                "新会话的默认协议",
              ],
              [
                "model",
                "string",
                "gpt-6.1-sol / claude-opus-5-5",
                "默认模型名称（可被 /model 或 --model 覆盖）",
              ],
              [
                "reasoning_effort",
                "low / medium / high / xhigh / max",
                "high",
                "推理强度（可被 /effort 覆盖）",
              ],
              [
                "mid_turn_steering",
                "auto / true / false",
                "auto",
                "是否允许在模型生成过程中通过 WebSocket 实时转向",
              ],
              [
                "bash_timeout_s",
                "number",
                "120",
                "当模型未指定超时时，单条 bash 命令的默认超时（秒）",
              ],
              ["request_max_retries", "0–100", "4", "HTTP 5xx 或连接失败时的最大重试次数"],
              ["stream_idle_timeout_ms", "number", "300000", "流式响应等待数据的空闲超时（毫秒）"],
              ["gateway", "object", "none", "多模型统一网关设置（详见网关文档）"],
              ["mcp_servers", "object", "none", "MCP 服务器配置（也可由 freehand mcp add 写入）"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "可选的上下文自动压缩（默认关闭）",
            text: "Freehand 默认由模型自主管理上下文，但仍在 Settings → Context 或 config.json 中保留了可选的自动压缩开关（其实现改写自 badlogic/pi-mono）。",
          },
        ],
      },
    ],
  },
  {
    slug: "providers",
    group: "界面与配置",
    title: "模型与服务商接入",
    description:
      "配置 OpenAI、Anthropic、GitHub Copilot、Amazon Bedrock、Azure、Vertex AI 及兼容接口。",
    sections: [
      {
        id: "provider-matrix",
        heading: "全部支持的服务商",
        blocks: [
          {
            type: "table",
            caption: "Freehand 官方支持的服务商与登录方式",
            headers: ["服务商", "登录 / 启动方式", "说明"],
            rows: [
              [
                "OpenAI（默认）",
                "freehand login 或 freehand login openai",
                "支持 ChatGPT Plus / Pro 订阅或 OPENAI_API_KEY",
              ],
              [
                "Anthropic",
                "freehand login anthropic + --provider anthropic",
                "使用 ANTHROPIC_API_KEY；不支持 Claude 订阅账号",
              ],
              [
                "GitHub Copilot（实验性）",
                "安装 freehand-ai[copilot]，运行 freehand login copilot",
                "基于官方 microsoft-copilot-sdk（需 Python 3.11+）",
              ],
              [
                "Amazon Bedrock",
                "freehand login bedrock / bedrock-openai",
                "使用 Bedrock API Key 与目标区域",
              ],
              [
                "Azure OpenAI / Foundry",
                "freehand login azure / azure-claude",
                "需提供 API Key、Resource 与 Deployment",
              ],
              [
                "Google Vertex AI",
                "安装 freehand-ai[vertex] + gcloud ADC 登录",
                "运行 freehand login vertex（Gemini）或 vertex-claude",
              ],
              [
                "兼容 OpenAI Chat Completions",
                "--provider openai-chat --api-base <url> --api-key-env <VAR>",
                "支持 OpenRouter、vLLM、Ollama 等任何兼容端点",
              ],
            ],
          },
        ],
      },
      {
        id: "copilot-notes",
        heading: "GitHub Copilot 实验性适配器说明",
        blocks: [
          {
            type: "paragraph",
            text: "Freehand 通过官方 Copilot SDK 接入你的 GitHub Copilot 订阅，不模仿 IDE 或调用未公开接口。首次使用时需要下载固定版本的原生运行时：",
          },
          {
            type: "code",
            lang: "bash",
            caption: "安装并登录 GitHub Copilot 适配器",
            code: `uv tool install --python 3.12 'freehand-ai[copilot]'
freehand login copilot --default
freehand models --provider copilot`,
          },
        ],
      },
    ],
  },
  {
    slug: "gateway",
    group: "界面与配置",
    title: "网关接入与账号绑定",
    description:
      "使用 LiteLLM 等网关用一个 Key 访问 GPT、Claude 与 Gemini，并通过账号绑定保持 Prompt Cache 命中。",
    sections: [
      {
        id: "gateway-config",
        heading: "一次配置，全模型路由",
        blocks: [
          {
            type: "paragraph",
            text: "如果你使用 LiteLLM 等统一网关同时代理 Responses、Messages 与 Chat Completions 接口，只需在 ~/.freehand/config.json 中配置一次 gateway 对象：",
          },
          {
            type: "code",
            lang: "json",
            caption: "~/.freehand/config.json 网关示例",
            code: `{
  "gateway": {
    "api_base": "http://127.0.0.1:4000/v1",
    "api_key_env": "GATEWAY_API_KEY"
  },
  "model": "gw-gpt-6-astra",
  "reasoning_effort": "high"
}`,
          },
          {
            type: "list",
            items: [
              "模型名包含 claude-：自动路由到去掉 /v1 后缀（或 gateway.anthropic_api_base）的 Anthropic Messages API",
              "模型名包含 gemini-：路由到网关的 Chat Completions 接口",
              "其余模型：默认路由到 OpenAI Responses API；gw- 等网关前缀在查找内置定价与上下文窗口时会自动忽略",
              "运行中切换 /model 时，Freehand 会自动把 transcript.json 转换为目标协议格式并告知模型（由于早期推理签名仅对原模型有效，跨协议切换会省略历史推理块）",
            ],
          },
        ],
      },
      {
        id: "account-pinning",
        heading: "账号绑定以提升 Prompt Cache 命中率",
        blocks: [
          {
            type: "paragraph",
            text: "在多账号轮询网关背后，随机分发请求会破坏前缀缓存（Prompt Cache）。你可以在 gateway 中添加 accounts 映射，将特定前缀固定路由到同一部署账号：",
          },
          {
            type: "code",
            lang: "json",
            caption: "将 gw- 前缀模型固定到 team-a 账号",
            code: `{
  "gateway": {
    "api_base": "http://127.0.0.1:4000/v1",
    "api_key_env": "GATEWAY_API_KEY",
    "accounts": {
      "gw-": "team-a"
    }
  }
}`,
          },
          {
            type: "paragraph",
            text: "发送请求时，gw-gpt-6-astra 会作为 gw/gpt-6-astra@team-a 发往 LiteLLM，而会话界面与费用计算仍保留原模型名。",
          },
        ],
      },
    ],
  },
  {
    slug: "benchmarks",
    group: "评测、安全与集成",
    title: "基准测试与 Harbor 复现",
    description:
      "查看 5 个主流基准、3 个前沿模型家族的完整对比结果，以及使用 Harbor 复现评测的步骤。",
    sections: [
      {
        id: "results-summary",
        heading: "前沿模型全面领先，弱模型表现反转",
        blocks: [
          {
            type: "paragraph",
            text: "在 Terminal-Bench 4、Terminal-Bench Science、Agents' Last Exam、OSWorld 2.1 与 AutomationBench 共 11 项设置中，Freehand 每一项都取得了最高得分和最低成本，单任务归一化平均耗时（31.7 分钟）也最短——其他框架在同机同端点并行重跑中多耗时 17–62%。",
          },
          {
            type: "paragraph",
            text: "当换成较小或较弱的模型时（如 Terminal-Bench 4 上的 GPT-6 Sol 29.2% vs Codex 34.9%、Claude Sonnet 5.5 34.9% vs Claude Code 41.6%、DeepSeek V4.1 Flash 23.8% vs DeepSeek Harness 28.9%），结论会反过来——第一方框架得分更高。这印证了核心观点：Freehand 的收益来自模型自身的决策能力。",
          },
        ],
      },
      {
        id: "harbor-repro",
        heading: "使用 Harbor 复现基准评测",
        blocks: [
          {
            type: "paragraph",
            text: "src/freehand/runtime/ 采用纯 Python 标准库编写，兼容 Python 3.9，可直接拷贝进任务容器。freehand.integrations.harbor:FreehandAgent 提供了官方 Harbor 适配器：",
          },
          {
            type: "code",
            lang: "bash",
            caption: "安装 Harbor 并运行基准测试（需 Python 3.12+）",
            code: `pip install git+https://github.com/microsoft/FreeHand harbor
harbor run -p tasks/<task> -a freehand.integrations.harbor:FreehandAgent -m gpt-6-astra \\
  --ak reasoning_effort=high --ak api_base=http://<proxy>/v1`,
          },
          {
            type: "list",
            items: [
              "每次请求采用单次 JSON 响应（关闭流式传输与 prompt_cache_key），保证基线横向可比",
              "强制使用环境变量 API Key（auth=api_key），不使用 ChatGPT 订阅",
              "模型状态栏统一采用基准固定计价（输入 $10 / 缓存命中 $1 / 输出 $50 每百万 token）",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "security",
    group: "评测、安全与集成",
    title: "安全模型与容器隔离",
    description:
      "理解 Freehand“外划边界、内交模型”的安全哲学，以及使用 Docker 容器隔离不可信代码的完整配置。",
    sections: [
      {
        id: "security-model",
        heading: "核心安全边界",
        blocks: [
          {
            type: "callout",
            tone: "warning",
            title: "无沙箱、无确认弹窗",
            text: "无论在终端、浏览器、无界面模式还是 ACP 客户端中，模型执行的每一条命令都直接继承你的系统权限，能够读写你的文件、使用网络、SSH 密钥和环境变量。",
          },
          {
            type: "list",
            items: [
              "仓库内容属于不可信输入：仅在你明确点击信任过的文件夹中，Freehand 才会加载该项目的 AGENTS.md（或 CLAUDE.md）与项目技能。",
              "打开文件夹不运行仓库钩子：读取 @ 文件补全列表与 /undo 快照时，不会执行仓库 .git/config 中的 hooks。",
              '环境变量过滤：可在 config.json 中设置 shell_environment_policy 为 {"ignore_default_excludes": false}，自动剥离含 *KEY*、*SECRET*、*TOKEN* 的敏感变量。',
              "pre_bash 钩子：可在 ~/.freehand/config.json 配置 pre_bash 钩子，在命令执行前进行拦截或拒绝。",
              "零遥测承诺：Freehand 不上报任何使用统计；Web 与桌面端仅会对回复中的公网链接向 Google favicon 服务请求小图标（绝不发送内网地址、IP 或主流代码托管站点）。",
            ],
          },
        ],
      },
      {
        id: "docker-isolation",
        heading: "使用 Docker 容器隔离不可信项目",
        blocks: [
          {
            type: "paragraph",
            text: "运行不可信代码或无人值守任务时，官方建议将边界划在容器之外。下方 Dockerfile 只挂载当前工作目录与独立的 FREEHAND_HOME 卷，确保模型无法触及宿主机主目录、SSH 密钥或云凭据：",
          },
          {
            type: "code",
            lang: "dockerfile",
            caption: "官方隔离容器 Dockerfile（节选自 docs/container.md）",
            code: `FROM python:3.12-slim

RUN apt-get update \\
 && apt-get install -y --no-install-recommends git curl ca-certificates \\
 && rm -rf /var/lib/apt/lists/*

ARG FREEHAND_SPEC=git+https://github.com/microsoft/FreeHand
RUN pip install --no-cache-dir "$FREEHAND_SPEC"

ENV FREEHAND_HOME=/freehand-home
RUN mkdir -p /freehand-home /work && chmod 777 /freehand-home /work
WORKDIR /work
ENTRYPOINT ["freehand"]`,
          },
          {
            type: "code",
            lang: "bash",
            caption: "构建并在当前项目目录启动容器",
            code: `docker build -t freehand .
docker run -it --rm \\
  -e OPENAI_API_KEY \\
  -v "$PWD:/work" \\
  -v freehand-home:/freehand-home \\
  freehand`,
          },
        ],
      },
    ],
  },
  {
    slug: "acp",
    group: "评测、安全与集成",
    title: "编辑器集成（ACP v1）",
    description: "通过 Agent Client Protocol v1 将 Freehand 接入 Zed 等本地编辑器与客户端。",
    sections: [
      {
        id: "acp-overview",
        heading: "ACP v1 协议工作方式",
        blocks: [
          {
            type: "paragraph",
            text: "freehand acp 通过稳定的 Agent Client Protocol v1 暴露服务。客户端会启动一个本地子进程，并在 stdin/stdout 上交换换行分隔的 JSON-RPC 消息（非网络服务；stdout 专用于协议，诊断日志输出到 stderr）。",
          },
          {
            type: "code",
            lang: "bash",
            caption: "先在终端完成登录并获取绝对路径",
            code: `freehand login
command -v freehand   # 将输出的绝对路径填入编辑器配置`,
          },
        ],
      },
      {
        id: "zed-setup",
        heading: "在 Zed 编辑器中配置 Freehand",
        blocks: [
          {
            type: "paragraph",
            text: "在 Zed 的 Agent Settings → External Agents → Add Agent → Add Custom Agent 中添加以下配置（将 command 替换为 command -v freehand 的实际输出路径）：",
          },
          {
            type: "code",
            lang: "json",
            caption: "Zed Custom Agent 配置",
            code: `{
  "agent_servers": {
    "Freehand": {
      "type": "custom",
      "command": "/absolute/path/to/freehand",
      "args": ["acp"],
      "env": {}
    }
  }
}`,
          },
          {
            type: "callout",
            tone: "warning",
            title: "ACP 模式的安全边界",
            text: "freehand acp 不会额外增加沙箱，也不使用 ACP 权限确认弹窗；编辑器的审批 UI 并不是 Freehand bash 命令的安全边界，所有命令仍以当前用户权限执行。",
          },
        ],
      },
    ],
  },
];

export function getDocPage(slug: string): DocPageData {
  return DOC_PAGES.find((d) => d.slug === slug) ?? DOC_PAGES[0];
}
