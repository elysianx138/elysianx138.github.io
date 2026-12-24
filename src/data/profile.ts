export type Lang = 'en' | 'zh'

export interface BilingualText {
  en: string
  zh: string
}

export const PROFILE = {
  handle: 'elysianx',
  name: 'elysianx',
  tagline: {
    en: 'CS Undergrad · Systems & Indie Builder · Writer',
    zh: '计算机科学 · 系统工程与独立开发 · 专栏写作',
  },
  location: {
    en: 'Remote / CN',
    zh: '国内 · 远程开发',
  },
  status: {
    en: 'Building DragonBench to study multi-agent planning in Minecraft',
    zh: '正在开发 DragonBench，研究 Minecraft 中的多智能体协作',
  },
  bio: {
    en: 'CS undergraduate and independent builder. I build native Vue 3 UI primitives (Vetra-UI), ship browser indie games, contribute to open-source AI/systems repositories, and publish long-form essays on systems engineering, financial history, and decision-making.',
    zh: '计算机科学本科背景，独立开发者与专栏作者。长期关注 C++/Linux 系统工程、AI Agent 工具链、独立游戏开发，并持续撰写商业史与认知决策长文，所有工程实践与开源资源均在此站统一归档。',
  },
  links: {
    vetra: 'https://vetra-ui.pages.dev/',
    vetraRepo: 'https://github.com/elysianx138/Vetra-UI',
    eido: 'https://eido-studio.pages.dev',
    github: 'https://github.com/elysianx138',
    twitter: 'https://x.com/Elysianx1f',
    devto: 'https://dev.to/elysianx138/',
    itch: 'https://elysianx1f.itch.io',
    email: 'mailto:elysianx138@gmail.com',
  },
}

export interface ResumeEntry {
  label: BilingualText
  title: BilingualText
  detail: BilingualText
}

export const DRAGONBENCH: ResumeEntry = {
    label: { en: 'In progress', zh: '正在开发' },
    title: { en: 'DragonBench · Multi-agent planning in Minecraft', zh: 'DragonBench · Minecraft 多智能体协作评测' },
    detail: {
      en: 'In DragonBench, teams of four agents try to defeat the Ender Dragon in Minecraft survival mode. I compare progress, time and cost across different routes. In LiveCraft, I also test how custom skills affect a single agent building a house.',
      zh: '我在开发 DragonBench，让四个智能体在 Minecraft 生存模式中组队挑战末影龙。它们可以选择不同路线，我用任务进度、耗时和成本比较各队的长期规划能力。近期也在 LiveCraft 中测试自研技能对单个智能体建房的影响。',
    },
  }

export const RESUME_SUMMARY: ResumeEntry[] = [
  {
    label: { en: 'Focus', zh: '工程方向' },
    title: {
      en: 'Systems Engineering, AI Tooling & Frontend Architecture',
      zh: 'C++ / Linux 系统编程、AI Agent 工具链与前端架构',
    },
    detail: {
      en: 'Hands-on with C++, Linux systems programming, Python/FastAPI, TypeScript, Vue 3, React, Docker, Redis, and SQLite.',
      zh: '主攻 C++、Linux 系统底层与 Python/FastAPI 后端服务，熟悉 TypeScript、Vue 3 / React 工程化与容器部署。',
    },
  },
  {
    label: { en: 'Open Source', zh: '开源贡献' },
    title: {
      en: 'Production PRs merged across 6k+ star AI & platform repos',
      zh: '向多个开源项目提交合并 PR（最高 6.1k Stars）',
    },
    detail: {
      en: 'Contributed Docker Compose healthcheck & cache volumes to openmed (6.1k stars), health endpoints to Prism-platform, and SQLite graph fixes to RAG-CHAT.',
      zh: '为 openmed（6.1k★）贡献 Docker 与健康检查配置，为 Prism-platform 与 RAG-CHAT 修复监控接口及 SQLite 兼容问题。',
    },
  },
  {
    label: { en: 'Shipped', zh: '上线作品' },
    title: {
      en: 'Vetra-UI, Eido Studio, Multi-Robot Dispatch & Indie Games',
      zh: 'Vetra-UI 组件库、Eido 创作工具、多机调度仿真与独立游戏',
    },
    detail: {
      en: 'End-to-end delivery from WebGL2 shaders and ROS2 scheduling abstractions to live browser games on itch.io.',
      zh: '具备从 WebGL2 交互渲染、ROS2 集群调度抽象到完整 Web 产品及独立游戏上线的全链路交付经验。',
    },
  },
  {
    label: { en: 'Writing', zh: '技术与写作' },
    title: {
      en: 'Technical Logs & Business-History Column ("Odysseus Long Night")',
      zh: '技术踩坑笔记与独立商业历史专栏「奥德修斯的长夜」',
    },
    detail: {
      en: 'Publishing C++ systems notes alongside historical case studies on financial cycles, organizational behavior, and cognitive biases.',
      zh: '持续输出 C++ 内存与容器工程笔记，以及金融史、组织心理学与长周期决策分析。',
    },
  },
]

export interface StoreItem {
  id: string
  category: 'free' | 'template'
  title: BilingualText
  desc: BilingualText
  badge: BilingualText
  priceLabel: BilingualText
  highlights: { en: string[]; zh: string[] }
  buyNote?: BilingualText
  primaryCta: { label: BilingualText; url: string }
  secondaryCta?: { label: BilingualText; url: string }
}

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'vetra-pro-templates',
    category: 'template',
    title: {
      en: 'Vetra-UI Starter Templates (Vue 3)',
      zh: 'Vetra-UI 整站源码模板包（Vue 3）',
    },
    desc: {
      en: 'Production-ready portfolio, indie product landing page, and dashboard templates built on Vetra-UI. Clean TypeScript source ready to customize.',
      zh: '基于 Vetra-UI 打造的独立开发者主页、产品落地页与仪表盘整站源码模板，结构清晰，改文案即可部署上线。',
    },
    badge: { en: 'Commercial', zh: '商业资源' },
    priceLabel: { en: 'EARLY ACCESS', zh: '预约购买' },
    highlights: {
      en: ['Portfolio + Product Landing + Link Hub layouts', 'Light & Dark presets', 'Clean Vue 3 + TypeScript source code'],
      zh: ['含个人作品集 / 产品落地页 / 资源中枢三套布局', '亮色暖纸与暗夜双主题预设', '完整 Vue 3 + TypeScript 源码交付'],
    },
    buyNote: {
      en: 'Direct purchase checkout coming soon (Stripe / Lemon Squeezy). Contact via email or X for immediate access or custom setup.',
      zh: '站内直购结账通道即将上线（支持微信/支付宝及海外卡）；如需抢先获取源码或定制搭建，可直接邮件或私信联系。',
    },
    primaryCta: {
      label: { en: 'Request Access / Buy', zh: '联系购买 / 预约' },
      url: 'mailto:elysianx138@gmail.com?subject=Vetra-UI%20Starter%20Templates',
    },
    secondaryCta: {
      label: { en: 'Preview Vetra-UI', zh: '查看组件演示' },
      url: 'https://vetra-ui.pages.dev/',
    },
  },
  {
    id: 'vetra-ui',
    category: 'free',
    title: {
      en: 'Vetra-UI — Vue 3 Liquid Glass',
      zh: 'Vetra-UI — Vue 3 液态玻璃组件库',
    },
    desc: {
      en: 'Native Vue 3 liquid-glass components powered by WebGL2 refraction and spring physics. Zero React, Three.js, or Tailwind runtime lock-in.',
      zh: '原生 Vue 3 液态玻璃组件库，采用 WebGL2 实时折射与弹簧物理动效，不绑定 React / Three.js / Tailwind 运行时。',
    },
    badge: { en: 'Open Source', zh: '开源免费' },
    priceLabel: { en: 'FREE', zh: '免费' },
    highlights: {
      en: ['20+ glass components & motion primitives', 'Live interactive docs & playground', 'MIT-friendly local package build'],
      zh: ['20+ 组件与弹簧动效原语', '完整在线文档与实时交互演示站', '支持本地打包直接接入 Vue 3.5 项目'],
    },
    primaryCta: {
      label: { en: 'Live Demo', zh: '在线体验' },
      url: 'https://vetra-ui.pages.dev/',
    },
    secondaryCta: {
      label: { en: 'GitHub', zh: '源码仓库' },
      url: 'https://github.com/elysianx138/Vetra-UI',
    },
  },
  {
    id: 'c7s',
    category: 'free',
    title: {
      en: 'c7s — Creator Analytics + MCP',
      zh: 'c7s — 公众号/X 本地数据看板 + MCP',
    },
    desc: {
      en: 'Local-first Chrome/Edge Manifest V3 extension & zero-dependency MCP server for WeChat Official Account and X (Twitter) analytics.',
      zh: '纯本地运行的微信公众号 + X (Twitter) 创作者数据看板浏览器扩展与零依赖本地 MCP Server，支持 AI 助手直接分析跨平台表现。',
    },
    badge: { en: 'Extension + MCP', zh: '扩展 + MCP' },
    priceLabel: { en: 'FREE', zh: '免费开源' },
    highlights: {
      en: ['100% local-first (no backend server)', '7 MCP Tools · 4 Resources · 3 Prompts', 'Syncs WeChat & X cross-day growth'],
      zh: ['100% 纯本地存储，无需启动后端', '内置 7 个 MCP Tools / 4 Resources / 3 Prompts', '自动同步公众号与 X 历史表现及跨日增量'],
    },
    primaryCta: {
      label: { en: 'Get on GitHub', zh: 'GitHub 获取' },
      url: 'https://github.com/elysianx138/c7s',
    },
  },
  {
    id: 'extracting-asset-skill',
    category: 'free',
    title: {
      en: 'extracting-asset-skill',
      zh: 'AI 游戏资产提取 Agent Skill',
    },
    desc: {
      en: 'Open-source Agent Skill that extracts reusable 3D procedural models & UI feel from finished games into an AI-searchable library.',
      zh: '开源 Agent Skill：把已完工游戏里的 3D 模型和 UI 交互手感沉淀为可复用、可检索的本地资产库。',
    },
    badge: { en: 'Agent Skill', zh: '开源工具' },
    priceLabel: { en: 'FREE', zh: '免费' },
    highlights: {
      en: ['Universal Base + Style Pack architecture', 'Line-number CLI index for AI agents', 'Zero-PNG live Three.js showroom'],
      zh: ['通用底座 + 风格包双层解耦架构', 'AI 友好的行号级 CLI 检索', '零 PNG 实时 3D 预览展厅'],
    },
    primaryCta: {
      label: { en: 'Get on GitHub', zh: 'GitHub 获取' },
      url: 'https://github.com/elysianx138/awesome-extracting-asset-skill',
    },
  },
  {
    id: 'eido-studio',
    category: 'free',
    title: {
      en: 'Eido — Private AI OC Studio',
      zh: 'Eido — 私密 OC 创作工作室',
    },
    desc: {
      en: 'Subscription-free, 100% private AI art & storytelling studio built for Original Character (OC) creators and writers.',
      zh: '免订阅、私密优先的 AI 角色与故事创作工具，面向 OC 创作者与作者群体，积分永久有效。',
    },
    badge: { en: 'Web App', zh: '在线产品' },
    priceLabel: { en: 'FREE TRIAL', zh: '免费试用' },
    highlights: {
      en: ['Multi-OC consistency in one frame', 'Never trains on user creations', 'Free local export for cards & badges'],
      zh: ['多角色同框一致性控制', '严格私密，绝不用于模型训练', '支持角色卡等本地导出'],
    },
    primaryCta: {
      label: { en: 'Open Eido', zh: '打开 Eido' },
      url: 'https://eido-studio.pages.dev',
    },
  },
]

export const INDIE_GAMES = [
  {
    title: 'Derpy Blobs',
    desc: {
      en: 'A squishy, physics-based cozy blob-merge puzzle game built for instant browser joy and tactile bounce.',
      zh: '物理合成网页小游戏，主打 Q 弹反馈手感与轻量解压玩法。',
    },
    tag: { en: 'Physics Puzzle', zh: '物理合成' },
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'Drift Diary',
    desc: {
      en: 'A tiny, meditative 3D floating island builder with warm atmospheric lighting and zero-stress pacing.',
      zh: '3D 浮空岛建造小品，使用程序化 Three.js 场景搭建氛围光影。',
    },
    tag: { en: 'Cozy 3D', zh: '3D 建造' },
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'DNA Evolution',
    desc: {
      en: 'Fast, experimental arcade browser game exploring playful evolutionary loops and quick restarts.',
      zh: '实验性街机网页游戏，探索进化循环机制与极速重开体验。',
    },
    tag: { en: 'Arcade', zh: '街机实验' },
    url: 'https://elysianx1f.itch.io',
  },
]

export const OPEN_SOURCE_PRS = [
  {
    repo: 'maziyarpanahi/openmed',
    stars: '6.1k',
    url: 'https://github.com/maziyarpanahi/openmed/pull/564',
    pr: 'PR #564 · Add docker-compose.yml with HuggingFace cache volume & healthcheck',
  },
  {
    repo: 'open-rmf/rmf_ros2',
    stars: '126',
    url: 'https://github.com/open-rmf/rmf_ros2/pull/627',
    pr: 'PR #627 · Fix empty bid queue dereference in Auctioneer::receive_response',
  },
  {
    repo: 'NovaCode37/Prism-platform',
    stars: '242',
    url: 'https://github.com/NovaCode37/Prism-platform',
    pr: 'Add /api/health endpoint for uptime monitoring',
  },
  {
    repo: 'TianciJ/RAG-CHAT',
    stars: '',
    url: 'https://github.com/TianciJ/RAG-CHAT/pull/2',
    pr: 'PR #2 · Fix config.py & sqlite checkpoint graph compatibility',
  },
  {
    repo: 'helloalp/helloalp.github.io',
    stars: '',
    url: 'https://github.com/helloalp/helloalp.github.io/pull/1',
    pr: 'PR #1 · Add Docker support & rewrite README',
  },
]

export interface GithubExperiment {
  name: string
  desc: BilingualText
  url: string
  demoUrl?: string
}

export const GITHUB_EXPERIMENTS: GithubExperiment[] = [
  {
    name: 'Vetra-UI (Vue 3 Liquid Glass)',
    desc: {
      en: 'Native Vue 3 liquid-glass component library with WebGL2 refraction & spring motion.',
      zh: '原生 Vue 3 液态玻璃组件库，带 WebGL2 折射与弹簧物理动效。',
    },
    url: 'https://github.com/elysianx138/Vetra-UI',
    demoUrl: 'https://vetra-ui.pages.dev/',
  },
  {
    name: 'c7s (Creator Analytics + MCP)',
    desc: {
      en: 'Local-first WeChat & X creator analytics extension + zero-dependency stdio MCP server.',
      zh: '公众号 + X 纯本地数据看板浏览器扩展 + 零依赖本地 MCP Server。',
    },
    url: 'https://github.com/elysianx138/c7s',
  },
  {
    name: 'awesome-extracting-asset-skill',
    desc: {
      en: 'Open-source Agent Skill: Universal Base + Style Pack + Zero-PNG live showroom.',
      zh: '开源 Agent Skill：通用底座 + 风格包 + 零 PNG 实时展厅。',
    },
    url: 'https://github.com/elysianx138/awesome-extracting-asset-skill',
  },
  {
    name: 'Mini_Dispatch',
    desc: {
      en: 'Multi-robot inspection dispatch simulator (ROS2 cluster scheduling abstraction).',
      zh: '多机器人巡检调度仿真器（ROS2 集群任务分配与路径规划抽象）。',
    },
    url: 'https://github.com/elysianx138/Mini_Dispatch',
  },
  {
    name: 'Linux-system-lab',
    desc: {
      en: 'Hands-on C++ and Linux systems learning notes.',
      zh: 'C++ 与 Linux 系统编程实战笔记。',
    },
    url: 'https://github.com/elysianx138',
  },
  {
    name: 'Eido',
    desc: {
      en: 'Private AI art & OC storytelling side project.',
      zh: '私密 AI 角色绘画与故事创作项目。',
    },
    url: 'https://eido-studio.pages.dev',
  },
]

export const TECH_STACK = [
  'C++',
  'Linux',
  'Python',
  'FastAPI',
  'TypeScript',
  'Vue 3',
  'React',
  'WebGL2',
  'LangChain',
  'MCP',
  'Redis',
  'Docker',
  'SQLite',
  'Git',
]
