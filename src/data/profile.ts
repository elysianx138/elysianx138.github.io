export type Lang = 'en' | 'zh'

export interface BilingualText {
  en: string
  zh: string
}

export const PROFILE = {
  handle: 'elysianx',
  name: 'elysianx',
  tagline: {
    en: 'CS Undergrad · Indie Builder · Open Source',
    zh: 'CS 本科生 · 独立开发者 · 开源创作者',
  },
  location: {
    en: 'Hong Kong',
    zh: '香港',
  },
  status: {
    en: 'Shipping Vetra-UI, cozy games & cross-platform essays',
    zh: '持续更新 Vetra-UI、独立小游戏与全平台专栏',
  },
  bio: {
    en: 'CS undergrad in Hong Kong. I build native Vue 3 liquid-glass UI (Vetra-UI), ship cozy browser games on itch.io, and sync engineering & business-history essays from X, dev.to, and WeChat.',
    zh: '常驻香港的 CS 本科生。打造原生 Vue 3 液态玻璃组件库 Vetra-UI、在 itch.io 发布独立小游戏，并把发在 X、dev.to 与公众号的文章和免费资源统一归档在这里。',
  },
  links: {
    vetra: 'https://vetra-ui.pages.dev/',
    vetraRepo: 'https://github.com/elysianx138/Vetra-UI',
    eido: 'https://eidooc.com',
    github: 'https://github.com/elysianx138',
    twitter: 'https://x.com/Elysianx1f',
    devto: 'https://dev.to/elysianx138/',
    itch: 'https://elysianx1f.itch.io',
    email: 'mailto:elysianx138@gmail.com',
  },
}

export interface StoreItem {
  id: string
  category: 'free' | 'template'
  emoji: string
  title: BilingualText
  desc: BilingualText
  badge: BilingualText
  priceLabel: BilingualText
  highlights: { en: string[]; zh: string[] }
  primaryCta: { label: BilingualText; url: string }
  secondaryCta?: { label: BilingualText; url: string }
  accentClass: string
}

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'vetra-ui',
    category: 'free',
    emoji: '🫧',
    title: {
      en: 'Vetra-UI — Vue 3 Liquid Glass',
      zh: 'Vetra-UI — Vue 3 液态玻璃组件库',
    },
    desc: {
      en: 'Native Vue 3 liquid-glass components powered by WebGL2 refraction and spring physics. Zero React, Three.js, or Tailwind runtime lock-in.',
      zh: '原生 Vue 3 液态玻璃组件库，保留 WebGL2 实时折射与弹簧动效，无需 React / Three.js / Tailwind 运行时依赖。',
    },
    badge: { en: 'Open Source', zh: '开源免费' },
    priceLabel: { en: 'FREE', zh: '免费' },
    highlights: {
      en: ['20+ glass components & motion primitives', 'Live interactive docs & playground', 'MIT-friendly local package build'],
      zh: ['20+ 液态玻璃组件与弹簧动效原语', '完整在线文档与实时交互演示站', '支持本地打包直接接入 Vue 3.5 项目'],
    },
    primaryCta: {
      label: { en: 'Live Demo', zh: '在线体验' },
      url: 'https://vetra-ui.pages.dev/',
    },
    secondaryCta: {
      label: { en: 'GitHub', zh: '源码仓库' },
      url: 'https://github.com/elysianx138/Vetra-UI',
    },
    accentClass: 'from-[#6C5CE7]/15 via-[#8B7CF6]/5 to-transparent',
  },
  {
    id: 'extracting-asset-skill',
    category: 'free',
    emoji: '🧩',
    title: {
      en: 'extracting-asset-skill',
      zh: 'AI 游戏资产提取 Agent Skill',
    },
    desc: {
      en: 'Open-source Agent Skill that extracts reusable 3D procedural models & UI feel from finished games into an AI-searchable library.',
      zh: '开源 Agent Skill：把已完工游戏里的 3D 模型和 UI 交互手感沉淀为可复用、可搜索的资产库。',
    },
    badge: { en: 'Agent Skill', zh: '免费工具' },
    priceLabel: { en: 'FREE', zh: '免费' },
    highlights: {
      en: ['Universal Base + Style Pack architecture', 'Line-number CLI index for AI agents', 'Zero-PNG live Three.js showroom'],
      zh: ['通用底座 + 风格包双层解耦架构', 'AI 友好的行号级 CLI 检索', '零 PNG 实时 3D 预览展厅'],
    },
    primaryCta: {
      label: { en: 'Get Skill Free', zh: '免费获取' },
      url: 'https://github.com/elysianx138/awesome-extracting-asset-skill',
    },
    accentClass: 'from-[#2F855A]/15 via-[#4ADE80]/5 to-transparent',
  },
  {
    id: 'eido-studio',
    category: 'free',
    emoji: '🎨',
    title: {
      en: 'Eido — Private AI OC Studio',
      zh: 'Eido — 私密 OC 创作工作室',
    },
    desc: {
      en: 'Subscription-free, 100% private AI art & storytelling studio built for Original Character (OC) creators and writers.',
      zh: '免订阅、100% 私密的 AI 角色与故事创作工具，面向 OC 创作者与小说作者，永久积分不过期。',
    },
    badge: { en: 'Web App', zh: '在线产品' },
    priceLabel: { en: 'FREE TRIAL', zh: '免费试用' },
    highlights: {
      en: ['Multi-OC consistency in one frame', 'Never trains on user creations', 'Free local export for cards & badges'],
      zh: ['多角色同框一致性控制', '严格私密，绝不用于模型训练', '角色卡/拍立得/吧唧图免费本地导出'],
    },
    primaryCta: {
      label: { en: 'Open Eido', zh: '立即体验' },
      url: 'https://eidooc.com',
    },
    accentClass: 'from-[#E85D4A]/15 via-[#F27260]/5 to-transparent',
  },
  {
    id: 'vetra-pro-templates',
    category: 'template',
    emoji: '✨',
    title: {
      en: 'Vetra-UI Starter Templates (Vue 3)',
      zh: 'Vetra-UI 高颜值整站模板包（Vue 3）',
    },
    desc: {
      en: 'Production-ready Liquid Glass portfolio, indie product landing page, and SaaS dashboard templates built on Vetra-UI.',
      zh: '基于 Vetra-UI 打造的独立开发者主页、设计师作品集与产品落地页整站源码模板，改文案即上线。',
    },
    badge: { en: 'Pro Template', zh: '商业模板' },
    priceLabel: { en: 'EARLY ACCESS', zh: '筹备中 · 预约' },
    highlights: {
      en: ['Portfolio + SaaS Landing + Link Hub', 'Light & Dark liquid-glass presets', 'Clean Vue 3 + TypeScript source code'],
      zh: ['含个人作品集 / 产品官网 / 资源中枢三套布局', '亮色暖纸与暗夜玻璃双主题预设', '干净的 Vue 3 + TypeScript 源码'],
    },
    primaryCta: {
      label: { en: 'DM on X for Early Access', zh: '联系预约 / 定制' },
      url: 'https://x.com/Elysianx1f',
    },
    secondaryCta: {
      label: { en: 'Preview Vetra-UI', zh: '先看组件演示' },
      url: 'https://vetra-ui.pages.dev/',
    },
    accentClass: 'from-[#D97706]/15 via-[#F59E0B]/5 to-transparent',
  },
]

export const INDIE_GAMES = [
  {
    title: 'Derpy Blobs',
    desc: {
      en: 'A squishy, physics-based cozy blob-merge puzzle game built for instant browser joy and tactile bounce.',
      zh: '软萌物理合成小游戏，主打解压的 Q 弹手感与打开即玩的轻松节奏。',
    },
    tag: { en: 'Physics Puzzle', zh: '物理合成' },
    emoji: '🫧',
    accentBg: 'from-[#E85D4A]/15 to-[#F27260]/5',
    badgeClass: 'bg-[#E85D4A]/15 text-[#D44A37] dark:text-[#F89687]',
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'Drift Diary',
    desc: {
      en: 'A tiny, meditative 3D floating island builder with warm atmospheric lighting and zero-stress pacing.',
      zh: '治愈系 3D 浮空岛建造小品，程序化 Three.js 场景搭配温暖氛围光影。',
    },
    tag: { en: 'Cozy 3D', zh: '治愈 3D' },
    emoji: '🏝️',
    accentBg: 'from-[#2F855A]/15 to-[#4ADE80]/5',
    badgeClass: 'bg-[#2F855A]/15 text-[#236B46] dark:text-[#7CE0A8]',
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'DNA Evolution',
    desc: {
      en: 'Fast, experimental arcade browser game exploring playful evolutionary loops and quick restarts.',
      zh: '快节奏实验性街机网页游戏，探索趣味进化循环与极速重开体验。',
    },
    tag: { en: 'Arcade Experiment', zh: '街机实验' },
    emoji: '🧬',
    accentBg: 'from-[#6C5CE7]/15 to-[#8B7CF6]/5',
    badgeClass: 'bg-[#6C5CE7]/15 text-[#5A4AD1] dark:text-[#B2A7FA]',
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
  emoji: string
  desc: BilingualText
  url: string
  demoUrl?: string
}

export const GITHUB_EXPERIMENTS: GithubExperiment[] = [
  {
    name: 'Vetra-UI (Vue 3 Liquid Glass)',
    emoji: '🫧',
    desc: {
      en: 'Native Vue 3 liquid-glass component library with WebGL2 refraction & spring motion.',
      zh: '原生 Vue 3 液态玻璃组件库，带 WebGL2 折射与弹簧物理动效。',
    },
    url: 'https://github.com/elysianx138/Vetra-UI',
    demoUrl: 'https://vetra-ui.pages.dev/',
  },
  {
    name: 'awesome-extracting-asset-skill',
    emoji: '🧩',
    desc: {
      en: 'Open-source Agent Skill: Universal Base + Style Pack + Zero-PNG live showroom.',
      zh: '开源 Agent Skill：通用底座 + 风格包 + 零 PNG 实时展厅。',
    },
    url: 'https://github.com/elysianx138/awesome-extracting-asset-skill',
  },
  {
    name: 'Mini_Dispatch',
    emoji: '🤖',
    desc: {
      en: 'Multi-robot inspection dispatch simulator (ROS2 cluster scheduling abstraction).',
      zh: '多机器人巡检调度仿真器（ROS2 集群任务分配与路径规划抽象）。',
    },
    url: 'https://github.com/elysianx138/Mini_Dispatch',
  },
  {
    name: 'Linux-system-lab',
    emoji: '🐧',
    desc: {
      en: 'Hands-on C++ and Linux systems learning notes.',
      zh: 'C++ 与 Linux 系统编程实战笔记。',
    },
    url: 'https://github.com/elysianx138',
  },
  {
    name: 'Eido (eidooc.com)',
    emoji: '🎨',
    desc: {
      en: 'Private AI art & OC storytelling side project.',
      zh: '私密 AI 角色绘画与故事创作项目。',
    },
    url: 'https://eidooc.com',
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
