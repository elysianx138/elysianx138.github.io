export const PROFILE = {
  handle: 'elysianx',
  name: 'elysianx',
  tagline: 'CS Undergraduate · Indie Game Dev · Writer',
  location: 'Hong Kong',
  status: 'Making cozy browser games & writing notes in HK',
  bio: 'CS undergrad based in Hong Kong. I make small, colorful browser games on itch.io, write essays about engineering and life, and tinker with C++, Linux, and occasional web experiments.',
  links: {
    vetra: 'https://vetra-ui.pages.dev/',
    eido: 'https://eidooc.com',
    github: 'https://github.com/elysianx138',
    twitter: 'https://x.com/Elysianx1f',
    devto: 'https://dev.to/elysianx138/',
    itch: 'https://elysianx1f.itch.io',
    email: 'mailto:elysianx138@gmail.com',
  },
}

export const INDIE_GAMES = [
  {
    title: 'Derpy Blobs',
    desc: 'A squishy, physics-based cozy blob-merge puzzle game built for instant browser joy and tactile bounce.',
    tag: 'Physics Puzzle',
    emoji: '🫧',
    accentBg: 'from-[#E85D4A]/15 to-[#F27260]/5',
    badgeClass: 'bg-[#E85D4A]/15 text-[#D44A37] dark:text-[#F89687]',
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'Drift Diary',
    desc: 'A tiny, meditative 3D floating island builder with warm atmospheric lighting and zero-stress pacing.',
    tag: 'Cozy 3D',
    emoji: '🏝️',
    accentBg: 'from-[#2F855A]/15 to-[#4ADE80]/5',
    badgeClass: 'bg-[#2F855A]/15 text-[#236B46] dark:text-[#7CE0A8]',
    url: 'https://elysianx1f.itch.io',
  },
  {
    title: 'DNA Evolution',
    desc: 'Fast, experimental arcade browser game exploring playful evolutionary loops and quick restarts.',
    tag: 'Arcade Experiment',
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
  desc: string
  url: string
  demoUrl?: string
}

export const GITHUB_EXPERIMENTS: GithubExperiment[] = [
  {
    name: 'Vetra-UI (Vue 3 Liquid Glass)',
    emoji: '🫧',
    desc: 'Native Vue 3 liquid-glass component library with WebGL2 refraction & spring motion.',
    url: 'https://github.com/elysianx138/Vetra-UI',
    demoUrl: 'https://vetra-ui.pages.dev/',
  },
  {
    name: 'awesome-extracting-asset-skill',
    emoji: '🧩',
    desc: 'Open-source Agent Skill: Universal Base + Style Pack + Zero-PNG live showroom.',
    url: 'https://github.com/elysianx138/awesome-extracting-asset-skill',
  },
  {
    name: 'Mini_Dispatch',
    emoji: '🤖',
    desc: 'Multi-robot inspection dispatch simulator (ROS2 cluster scheduling abstraction).',
    url: 'https://github.com/elysianx138/Mini_Dispatch',
  },
  {
    name: 'Linux-system-lab',
    emoji: '🐧',
    desc: 'Hands-on C++ and Linux systems learning notes.',
    url: 'https://github.com/elysianx138',
  },
  {
    name: 'Eido (eidooc.com)',
    emoji: '🎨',
    desc: 'Private AI art & OC storytelling side project.',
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
