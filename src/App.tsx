import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  GitPullRequest,
  Gamepad2,
  Terminal,
  BookOpen,
  Mail,
  Github,
  Clock,
  FlaskConical,
  Sparkles,
  Package,
  Search,
  Check,
  Copy,
} from 'lucide-react'
import { Navbar, NavTab } from './components/Navbar'
import { TiltCard } from './components/TiltCard'
import { PostView } from './components/PostView'
import { GlassButton, GlassTabs, GlassBadge, GlassToaster, toast } from './components/liquid-glass'
import { getAllPosts, getPostBySlug, BlogPost } from './lib/posts'
import {
  PROFILE,
  STORE_ITEMS,
  INDIE_GAMES,
  OPEN_SOURCE_PRS,
  GITHUB_EXPERIMENTS,
  TECH_STACK,
  Lang,
} from './data/profile'

const ACCENT_MAP: Record<BlogPost['accent'], string> = {
  coral: 'bg-[#E85D4A]/12 text-[#D44A37] dark:text-[#F89687]',
  eido: 'bg-[#6C5CE7]/12 text-[#5A4AD1] dark:text-[#B2A7FA]',
  sage: 'bg-[#2F855A]/12 text-[#236B46] dark:text-[#7CE0A8]',
  amber: 'bg-[#D97706]/12 text-[#B45D06] dark:text-[#FCD34D]',
}

type ArchiveCategory = 'all' | 'wechat' | 'games-ai' | 'tech'
type StoreFilter = 'all' | 'free' | 'template'

function parseHash(): { tab: NavTab; slug: string | null } {
  const hash = window.location.hash
  const postMatch = hash.match(/^#\/post\/([^/?#]+)/)
  if (postMatch) {
    return { tab: 'archive', slug: decodeURIComponent(postMatch[1]) }
  }
  if (hash === '#/store') return { tab: 'store', slug: null }
  if (hash === '#/projects') return { tab: 'projects', slug: null }
  if (hash === '#/archive') return { tab: 'archive', slug: null }
  return { tab: 'home', slug: null }
}

function matchesArchiveCategory(post: BlogPost, cat: ArchiveCategory): boolean {
  if (cat === 'all') return true
  const tagSet = post.tags.map((t) => t.toLowerCase())
  if (cat === 'wechat') {
    return post.tags.includes('公众号') || post.tags.includes('历史商业')
  }
  if (cat === 'games-ai') {
    return tagSet.some(
      (t) =>
        t.includes('game') ||
        t.includes('ai') ||
        t.includes('eido') ||
        t.includes('indie') ||
        t.includes('open source')
    )
  }
  // tech / essays
  return !post.tags.includes('公众号') && !matchesArchiveCategory(post, 'games-ai')
}

export default function App() {
  const allPosts = useMemo(() => getAllPosts(), [])

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('elysianx-theme')
      if (saved) return saved === 'dark'
    } catch {
      // ignore
    }
    return false
  })

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('elysianx-lang')
      if (saved === 'zh' || saved === 'en') return saved
    } catch {
      // ignore
    }
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('zh')) {
      return 'zh'
    }
    return 'en'
  })

  const initialRoute = useMemo(() => parseHash(), [])
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialRoute.slug)
  const [storeFilter, setStoreFilter] = useState<StoreFilter>('all')
  const [archiveCategory, setArchiveCategory] = useState<ArchiveCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) root.classList.add('dark')
    else root.classList.remove('dark')
    try {
      localStorage.setItem('elysianx-theme', isDark ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [isDark])

  useEffect(() => {
    try {
      localStorage.setItem('elysianx-lang', lang)
    } catch {
      // ignore
    }
  }, [lang])

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash()
      setActiveTab(parsed.tab)
      setSelectedSlug(parsed.slug)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTab = (tab: NavTab) => {
    setSelectedSlug(null)
    setActiveTab(tab)
    const targetHash = tab === 'home' ? '#/' : `#/${tab}`
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openPost = (slug: string) => {
    window.location.hash = `#/post/${encodeURIComponent(slug)}`
    setSelectedSlug(slug)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closePost = () => {
    setSelectedSlug(null)
    setActiveTab('archive')
    window.location.hash = '#/archive'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('elysianx138@gmail.com').catch(() => {})
    setCopiedEmail(true)
    toast.success(lang === 'zh' ? '已复制联系邮箱' : 'Email Copied', {
      description: 'elysianx138@gmail.com',
    })
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  const activePost = selectedSlug ? getPostBySlug(selectedSlug) : undefined

  const filteredStoreItems = useMemo(() => {
    if (storeFilter === 'all') return STORE_ITEMS
    return STORE_ITEMS.filter((item) => item.category === storeFilter)
  }, [storeFilter])

  const filteredArchivePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allPosts.filter((post) => {
      if (!matchesArchiveCategory(post, archiveCategory)) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [allPosts, archiveCategory, searchQuery])

  const latestThreePosts = useMemo(() => allPosts.slice(0, 3), [allPosts])

  const archiveOptions: { value: ArchiveCategory; label: string }[] =
    lang === 'zh'
      ? [
          { value: 'all', label: `全部 (${allPosts.length})` },
          { value: 'wechat', label: '公众号 · 历史商业' },
          { value: 'games-ai', label: '游戏与 AI' },
          { value: 'tech', label: 'C++ 与随笔' },
        ]
      : [
          { value: 'all', label: `All (${allPosts.length})` },
          { value: 'wechat', label: 'WeChat · History' },
          { value: 'games-ai', label: 'Games & AI' },
          { value: 'tech', label: 'C++ & Notes' },
        ]

  const storeOptions: { value: StoreFilter; label: string }[] =
    lang === 'zh'
      ? [
          { value: 'all', label: '全部资源' },
          { value: 'free', label: '免费白嫖' },
          { value: 'template', label: '商业模板' },
        ]
      : [
          { value: 'all', label: 'All' },
          { value: 'free', label: 'Freebies' },
          { value: 'template', label: 'Pro Templates' },
        ]

  return (
    <div className="paper-grain relative min-h-screen overflow-x-clip">
      {/* Apple Dynamic Island Style Liquid Ripple Toaster */}
      <GlassToaster
        side="top"
        align="center"
        gather
        title={lang === 'zh' ? 'elysianx · 创作中枢' : 'elysianx · Hub'}
      />

      {/* Ambient Drifting Studio Glows */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#E85D4A]/10 blur-[110px] dark:bg-[#E85D4A]/12"
        />
        <motion.div
          animate={{ x: [0, -45, 25, 0], y: [0, 35, -25, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-[#6C5CE7]/10 blur-[120px] dark:bg-[#6C5CE7]/14"
        />
        <motion.div
          animate={{ x: [0, 30, -30, 0], y: [0, -20, 30, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[#2F855A]/8 blur-[100px] dark:bg-[#2F855A]/10"
        />
      </div>

      <Navbar
        activeTab={activeTab}
        onNavigate={navigateTab}
        isDark={isDark}
        onToggleTheme={() =>
          setIsDark((d) => {
            const next = !d
            toast(
              next
                ? lang === 'zh'
                  ? '暗夜玻璃模式'
                  : 'Midnight Studio'
                : lang === 'zh'
                  ? '暖纸创作模式'
                  : 'Warm Paper Mode',
              {
                description: next
                  ? lang === 'zh'
                    ? '已切换至深色主题'
                    : 'Dark theme enabled'
                  : lang === 'zh'
                    ? '已切换至浅色主题'
                    : 'Light theme enabled',
              }
            )
            return next
          })
        }
        lang={lang}
        onToggleLang={() =>
          setLang((prev) => {
            const next: Lang = prev === 'zh' ? 'en' : 'zh'
            toast(next === 'zh' ? '已切换为简体中文' : 'Switched to English', {
              description:
                next === 'zh'
                  ? '所有页面与资源已同步中文视图'
                  : 'All views & resources updated to English',
            })
            return next
          })
        }
        isPostView={Boolean(activePost)}
      />

      <AnimatePresence mode="wait">
        {activePost ? (
          <PostView
            key={`post-${activePost.slug}`}
            post={activePost}
            lang={lang}
            onBack={closePost}
            onOpenStore={() => navigateTab('store')}
          />
        ) : (
          <motion.main
            key={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-between px-4 pt-22 pb-10 sm:px-6 lg:px-10"
          >
            {/* ==================== TAB 1: HOME (ONE-SCREEN BENTO HUB) ==================== */}
            {activeTab === 'home' && (
              <div className="grid gap-4 lg:grid-cols-12">
                {/* BENTO A: Pixel Cat Identity & All-Platform Social Hub (Col 5, Row 2) */}
                <TiltCard
                  glowColor="rgba(108, 92, 231, 0.22)"
                  maxTilt={4}
                  className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[var(--border-soft)] bg-gradient-to-br from-[#1C1633] via-[#261B47] to-[#1A1328] p-6 text-white shadow-xl lg:col-span-5"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#E85D4A]/35 blur-3xl"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-[#6C5CE7]/40 blur-3xl"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-4">
                      <motion.img
                        src="./avatar.jpg"
                        alt="elysianx pixel cat"
                        whileHover={{ rotate: -5, scale: 1.06 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                        className="h-20 w-20 shrink-0 rounded-2xl border-2 border-white/25 object-cover shadow-lg sm:h-24 sm:w-24"
                      />
                      <div>
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          ONLINE · HK 🇭🇰
                        </div>
                        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
                          elysianx
                        </h1>
                        <p className="text-xs text-white/75">{PROFILE.tagline[lang]}</p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-white/80">
                      {PROFILE.bio[lang]}
                    </p>

                    {/* Quick Stats */}
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTab('store')}
                        className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.06] p-2.5 text-left transition-colors hover:bg-white/[0.12]"
                      >
                        <div className="font-display text-lg font-bold text-white">
                          {STORE_ITEMS.length}
                        </div>
                        <div className="text-[11px] text-white/65">
                          {lang === 'zh' ? '资源/模板' : 'Resources'}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTab('projects')}
                        className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.06] p-2.5 text-left transition-colors hover:bg-white/[0.12]"
                      >
                        <div className="font-display text-lg font-bold text-amber-300">6.1k+</div>
                        <div className="text-[11px] text-white/65">
                          {lang === 'zh' ? '最高 PR 仓库' : 'Top PR Repo'}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTab('archive')}
                        className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.06] p-2.5 text-left transition-colors hover:bg-white/[0.12]"
                      >
                        <div className="font-display text-lg font-bold text-white">
                          {allPosts.length}
                        </div>
                        <div className="text-[11px] text-white/65">
                          {lang === 'zh' ? '归档文章' : 'Synced Posts'}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* All-Platform Social Matrix */}
                  <div className="relative z-10 mt-5 border-t border-white/10 pt-4">
                    <div className="mb-2.5 font-mono-code text-[10px] tracking-wider text-white/55 uppercase">
                      {lang === 'zh' ? '全平台直达 · Find me on' : 'Find me across platforms'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={PROFILE.links.twitter}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-neutral-900"
                      >
                        X (@Elysianx1f)
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-neutral-900"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      <a
                        href={PROFILE.links.itch}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 rounded-full bg-[#E85D4A]/85 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#E85D4A]"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" />
                        itch.io
                      </a>
                      <a
                        href={PROFILE.links.devto}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-neutral-900"
                      >
                        dev.to
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-neutral-900"
                      >
                        {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        {lang === 'zh' ? '复制邮箱' : 'Email'}
                      </button>
                    </div>
                  </div>
                </TiltCard>

                {/* RIGHT COLUMN: Vetra-UI Flagship + Games + Freebies Store (Col 7) */}
                <div className="flex flex-col gap-4 lg:col-span-7">
                  {/* BENTO B: Flagship Vetra-UI Showcase */}
                  <div className="relative overflow-hidden rounded-[28px] border border-[var(--border-soft)] bg-gradient-to-br from-[#6C5CE7]/14 via-[var(--bg-card)] to-[#E85D4A]/8 p-6 shadow-[var(--shadow-card)]">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6C5CE7]/15 text-2xl">
                          🫧
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-code text-[11px] font-bold tracking-wider text-[#5A4AD1] uppercase dark:text-[#B2A7FA]">
                              {lang === 'zh' ? '开源代表作 · FLAGSHIP' : 'FLAGSHIP · OPEN SOURCE'}
                            </span>
                            <GlassBadge className="bg-[#6C5CE7] text-white">Vue 3</GlassBadge>
                          </div>
                          <h2 className="font-display mt-0.5 text-2xl font-bold text-[var(--text-primary)]">
                            Vetra-UI · Liquid Glass
                          </h2>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#2F855A]/15 px-3 py-1 font-mono-code text-xs font-bold text-[#236B46] dark:text-[#7CE0A8]">
                        {lang === 'zh' ? '免费开源 · WebGL2' : 'FREE · WebGL2'}
                      </span>
                    </div>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                      {lang === 'zh'
                        ? '原生 Vue 3 液态玻璃组件库：完整保留 WebGL2 实时折射与弹簧物理动效，去除 React / Three.js / Tailwind 运行时依赖。配套独立开发者整站模板持续更新中。'
                        : 'Native Vue 3 liquid-glass component library preserving WebGL2 refraction and spring physics — zero React, Three.js, or Tailwind runtime dependencies.'}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <GlassButton
                        asChild
                        material="tinted"
                        size="md"
                        icon={<ArrowUpRight className="h-4 w-4" />}
                        className="bg-[#6C5CE7] text-white"
                      >
                        <a href={PROFILE.links.vetra} target="_blank" rel="noopener">
                          {lang === 'zh' ? '在线演示站 (vetra-ui.pages.dev)' : 'Live Demo (vetra-ui.pages.dev)'}
                        </a>
                      </GlassButton>
                      <GlassButton
                        asChild
                        material="clear"
                        size="md"
                        icon={<Github className="h-4 w-4" />}
                        iconPosition="start"
                      >
                        <a href={PROFILE.links.vetraRepo} target="_blank" rel="noopener">
                          GitHub
                        </a>
                      </GlassButton>
                      <GlassButton
                        material="clear"
                        size="md"
                        icon={<Sparkles className="h-4 w-4 text-[var(--accent-coral)]" />}
                        iconPosition="start"
                        onClick={() => navigateTab('store')}
                      >
                        {lang === 'zh' ? '查看模板与资源' : 'Templates & Freebies'}
                      </GlassButton>
                    </div>
                  </div>

                  {/* BENTO C & D: Side-by-Side Indie Games + Freebies/Store */}
                  <div className="grid flex-1 gap-4 sm:grid-cols-2">
                    {/* C: Indie Games Card */}
                    <div className="flex flex-col justify-between rounded-[28px] border border-[var(--border-soft)] bg-gradient-to-br from-[#E85D4A]/10 via-[var(--bg-card)] to-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold tracking-wider text-[#D44A37] uppercase dark:text-[#F89687]">
                            <Gamepad2 className="h-3.5 w-3.5" />
                            {lang === 'zh' ? '独立小游戏' : 'Indie Games'}
                          </span>
                          <a
                            href={PROFILE.links.itch}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-coral)]"
                          >
                            itch.io <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <div className="mt-3 space-y-2">
                          {INDIE_GAMES.map((g) => (
                            <a
                              key={g.title}
                              href={g.url}
                              target="_blank"
                              rel="noopener"
                              className="group flex items-center justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)]/80 px-3 py-2 transition-colors hover:border-[var(--accent-coral)]/45"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="text-lg">{g.emoji}</span>
                                <div>
                                  <div className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-coral)]">
                                    {g.title}
                                  </div>
                                  <div className="text-[11px] text-[var(--text-muted)]">
                                    {g.tag[lang]}
                                  </div>
                                </div>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateTab('projects')}
                        className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-coral)]"
                      >
                        {lang === 'zh' ? '查看全部作品与开源 PR' : 'View all projects & PRs'} →
                      </button>
                    </div>

                    {/* D: Resources & Commercial Store Shortcut */}
                    <div className="flex flex-col justify-between rounded-[28px] border border-[var(--border-soft)] bg-gradient-to-br from-[#2F855A]/10 via-[var(--bg-card)] to-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold tracking-wider text-[#236B46] uppercase dark:text-[#7CE0A8]">
                            <Package className="h-3.5 w-3.5" />
                            {lang === 'zh' ? '资源与商店' : 'Resources & Store'}
                          </span>
                          <span className="rounded-full bg-[#2F855A]/15 px-2 py-0.5 text-[10px] font-bold text-[#236B46] dark:text-[#7CE0A8]">
                            FREE + PRO
                          </span>
                        </div>
                        <h3 className="font-display mt-2.5 text-lg font-bold text-[var(--text-primary)]">
                          {lang === 'zh' ? '免费工具 · 模板 · 产品' : 'Freebies, Skills & Templates'}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {lang === 'zh'
                            ? '整理好直接拿走：Vetra-UI 开源组件、AI 游戏资产提取 Skill、Eido OC 创作台与 Vue 3 整站模板。'
                            : 'Grab free open-source tools, Agent Skills, Eido OC Studio, and upcoming Vue 3 liquid-glass site templates.'}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                            🫧 Vetra-UI
                          </span>
                          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                            🧩 Asset Skill
                          </span>
                          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                            🎨 Eido
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <GlassButton
                          material="tinted"
                          size="sm"
                          icon={<ArrowUpRight className="h-3.5 w-3.5" />}
                          className="w-full justify-center bg-[#2F855A] text-white"
                          onClick={() => navigateTab('store')}
                        >
                          {lang === 'zh' ? '进入资源与商品页' : 'Open Resources & Store'}
                        </GlassButton>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BENTO E: Bottom Strip — Latest Cross-Platform Synced Archive (Col 12) */}
                <div className="rounded-[28px] border border-[var(--border-soft)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] lg:col-span-12">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[var(--accent-coral)]" />
                      <span className="font-display text-base font-bold text-[var(--text-primary)]">
                        {lang === 'zh'
                          ? '最新全平台同步归档（公众号 · dev.to · X）'
                          : 'Latest Synced Archive (WeChat · dev.to · X)'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTab('archive')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-coral)]"
                    >
                      {lang === 'zh'
                        ? `查看全部 ${allPosts.length} 篇文章`
                        : `Browse all ${allPosts.length} posts`}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {latestThreePosts.map((post) => (
                      <button
                        key={post.slug}
                        type="button"
                        onClick={() => openPost(post.slug)}
                        className="group flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)]/35 p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-coral)]/45 hover:bg-[var(--bg-card)]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-card)] text-xl shadow-sm">
                          {post.coverEmoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {post.tags[0] && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${ACCENT_MAP[post.accent]}`}
                              >
                                {post.tags[0]}
                              </span>
                            )}
                            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                              {post.date}
                            </span>
                          </div>
                          <div className="mt-1 line-clamp-1 text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-coral)]">
                            {post.title}
                          </div>
                          <div className="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
                            {post.summary}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 2: RESOURCES & STORE ==================== */}
            {activeTab === 'store' && (
              <div>
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-coral)] uppercase">
                      {lang === 'zh' ? '免费资源 · 数字商品' : 'Freebies & Digital Products'}
                    </span>
                    <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {lang === 'zh' ? '资源与商店' : 'Resources & Store'}
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                      {lang === 'zh'
                        ? '开源组件库、AI 工作流技能与独立产品体验入口，以及筹备中的 Vue 3 液态玻璃整站模板。'
                        : 'Open-source UI libraries, AI agent skills, indie products, and upcoming production Vue 3 liquid-glass templates.'}
                    </p>
                  </div>

                  <div className="max-w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    <GlassTabs<StoreFilter>
                      aria-label="Filter store items"
                      size="sm"
                      value={storeFilter}
                      onValueChange={setStoreFilter}
                      options={storeOptions}
                      highlightClassName="bg-white dark:bg-neutral-700"
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {filteredStoreItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, type: 'spring', stiffness: 240, damping: 24 }}
                    >
                      <TiltCard
                        maxTilt={3}
                        className={`flex h-full flex-col justify-between rounded-[28px] border border-[var(--border-soft)] bg-gradient-to-br ${item.accentClass} bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-card)] text-2xl shadow-sm">
                                {item.emoji}
                              </span>
                              <div>
                                <span className="font-mono-code text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                                  {item.badge[lang]}
                                </span>
                                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                                  {item.title[lang]}
                                </h2>
                              </div>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-3 py-1 font-mono-code text-[11px] font-bold ${
                                item.category === 'free'
                                  ? 'bg-[#2F855A]/15 text-[#236B46] dark:text-[#7CE0A8]'
                                  : 'bg-[#D97706]/15 text-[#B45D06] dark:text-[#FCD34D]'
                              }`}
                            >
                              {item.priceLabel[lang]}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.desc[lang]}
                          </p>

                          <ul className="mt-4 space-y-1.5">
                            {item.highlights[lang].map((point) => (
                              <li
                                key={point}
                                className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                              >
                                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-soft)] pt-4">
                          <GlassButton
                            asChild
                            material="tinted"
                            size="sm"
                            icon={<ArrowUpRight className="h-3.5 w-3.5" />}
                            className={
                              item.category === 'free'
                                ? 'bg-[#6C5CE7] text-white'
                                : 'bg-[#E85D4A] text-white'
                            }
                          >
                            <a href={item.primaryCta.url} target="_blank" rel="noopener">
                              {item.primaryCta.label[lang]}
                            </a>
                          </GlassButton>
                          {item.secondaryCta && (
                            <GlassButton
                              asChild
                              material="clear"
                              size="sm"
                              icon={<ArrowUpRight className="h-3.5 w-3.5" />}
                            >
                              <a href={item.secondaryCta.url} target="_blank" rel="noopener">
                                {item.secondaryCta.label[lang]}
                              </a>
                            </GlassButton>
                          )}
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB 3: PROJECTS & OPEN SOURCE ==================== */}
            {activeTab === 'projects' && (
              <div className="space-y-8">
                {/* Indie Games */}
                <section>
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-coral)] uppercase">
                        01 / {lang === 'zh' ? '独立游戏' : 'Playable Worlds'}
                      </span>
                      <h1 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                        {lang === 'zh' ? '网页小游戏 (itch.io)' : 'Indie Browser Games'}
                      </h1>
                    </div>
                    <a
                      href={PROFILE.links.itch}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-coral)]"
                    >
                      @Elysianx1f on itch.io <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {INDIE_GAMES.map((game, idx) => (
                      <TiltCard
                        key={game.title}
                        glowColor="rgba(232, 93, 74, 0.14)"
                        className={`relative flex h-full flex-col justify-between bg-gradient-to-br ${game.accentBg} p-5`}
                      >
                        {idx === 0 && (
                          <GlassBadge className="absolute -top-2.5 right-4 z-20 bg-[#E85D4A] text-white">
                            {lang === 'zh' ? '可在线玩' : 'Playable'}
                          </GlassBadge>
                        )}
                        <div>
                          <div className="mb-4 flex items-center justify-between">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-card)] text-2xl shadow-sm">
                              {game.emoji}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${game.badgeClass}`}
                            >
                              {game.tag[lang]}
                            </span>
                          </div>
                          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                            {game.title}
                          </h2>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {game.desc[lang]}
                          </p>
                        </div>
                        <div className="mt-4 border-t border-[var(--border-soft)] pt-3">
                          <a
                            href={game.url}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-coral)]"
                          >
                            {lang === 'zh' ? '浏览器直接试玩' : 'Play in Browser'}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                </section>

                {/* Open Source Repos & Merged PRs */}
                <section className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)]/90 p-6">
                    <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                      <FlaskConical className="h-3.5 w-3.5 text-[var(--accent-coral)]" />
                      {lang === 'zh' ? '开源项目与实验' : 'Open Source & Experiments'}
                    </div>
                    <div className="divide-y divide-[var(--border-soft)]">
                      {GITHUB_EXPERIMENTS.map((proj) => (
                        <motion.div
                          key={proj.name}
                          whileHover={{ x: 4 }}
                          className="group flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-start gap-3">
                            <span className="text-lg">{proj.emoji}</span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <a
                                  href={proj.url}
                                  target="_blank"
                                  rel="noopener"
                                  className="font-mono-code text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)]"
                                >
                                  {proj.name}
                                </a>
                                {proj.demoUrl && (
                                  <a
                                    href={proj.demoUrl}
                                    target="_blank"
                                    rel="noopener"
                                    className="inline-flex items-center gap-0.5 rounded-full bg-[#6C5CE7]/15 px-2 py-0.5 text-[10px] font-bold text-[#5A4AD1] transition-colors hover:bg-[#6C5CE7] hover:text-white dark:text-[#B2A7FA]"
                                  >
                                    Live Demo
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                              <div className="text-xs text-[var(--text-secondary)]">
                                {proj.desc[lang]}
                              </div>
                            </div>
                          </div>
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener"
                            aria-label={`Open ${proj.name}`}
                            className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)]/90 p-6">
                    <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                      <GitPullRequest className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      {lang === 'zh' ? '已合并的开源 PR' : 'Open Source PRs Merged'}
                    </div>
                    <div className="space-y-3">
                      {OPEN_SOURCE_PRS.map((item) => (
                        <motion.a
                          key={item.repo}
                          href={item.url}
                          target="_blank"
                          rel="noopener"
                          whileHover={{ x: 4 }}
                          className="block rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)]/40 p-3.5 transition-colors hover:border-[var(--accent-sage)]/40"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                                {item.repo}
                              </span>
                              {item.stars && (
                                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-amber-600 dark:text-amber-300">
                                  ⭐ {item.stars}
                                </span>
                              )}
                            </div>
                            <span className="rounded-full bg-[#2F855A]/15 px-2 py-0.5 text-[10px] font-bold text-[#2F855A] dark:text-[#7CE0A8]">
                              MERGED
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.pr}</p>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Compact Tech Stack */}
                <section className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)]/70 p-4">
                  <span className="mr-1 inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[var(--text-muted)] uppercase">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent-coral)]" />
                    Stack
                  </span>
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono-code text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </section>
              </div>
            )}

            {/* ==================== TAB 4: CROSS-PLATFORM ARCHIVE ==================== */}
            {activeTab === 'archive' && (
              <div>
                <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-coral)] uppercase">
                      {lang === 'zh'
                        ? '全平台内容同步库 · 公众号 / dev.to / X'
                        : 'Cross-Platform Content Sync · WeChat / dev.to / X'}
                    </span>
                    <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {lang === 'zh' ? '内容归档' : 'Writing Archive'}
                    </h1>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    {/* Search input */}
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'zh' ? '搜索文章...' : 'Search posts...'}
                        className="h-9 w-full rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] pr-3 pl-8 text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-coral)]/60 sm:w-52"
                      />
                    </div>

                    {/* Clean 4-Tab Category Filter (zero overflow) */}
                    <div className="max-w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      <GlassTabs<ArchiveCategory>
                        aria-label="Filter archive by category"
                        size="sm"
                        value={archiveCategory}
                        onValueChange={setArchiveCategory}
                        options={archiveOptions}
                        highlightClassName="bg-white dark:bg-neutral-700"
                      />
                    </div>
                  </div>
                </div>

                {filteredArchivePosts.length === 0 ? (
                  <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-muted)]">
                    {lang === 'zh' ? '没有找到匹配的文章。' : 'No matching posts found.'}
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {filteredArchivePosts.map((post) => (
                      <button
                        key={post.slug}
                        type="button"
                        onClick={() => openPost(post.slug)}
                        className="group block w-full cursor-pointer rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 text-left shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-coral)]/45"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-2xl transition-transform duration-200 group-hover:scale-110">
                              {post.coverEmoji}
                            </span>
                            <div>
                              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                                {post.tags.map((t) => (
                                  <span
                                    key={t}
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${ACCENT_MAP[post.accent]}`}
                                  >
                                    {t}
                                  </span>
                                ))}
                                <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                                  <Clock className="h-3 w-3" />
                                  {post.readingTime}
                                </span>
                              </div>
                              <h2 className="font-display text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)]">
                                {post.title}
                              </h2>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                                {post.summary}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono-code text-[11px] text-[var(--text-muted)]">
                            {post.date}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* COMPACT FOOTER */}
            <footer className="mt-8 border-t border-[var(--border-soft)] pt-6">
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex items-center gap-2.5 text-xs text-[var(--text-muted)]">
                  <img
                    src="./avatar.jpg"
                    alt="elysianx"
                    className="h-7 w-7 rounded-lg border border-[var(--border-soft)] object-cover"
                  />
                  <span className="font-display font-bold text-[var(--text-primary)]">
                    elysianx · {PROFILE.location[lang]} 🇭🇰
                  </span>
                  <span>·</span>
                  <span>
                    {lang === 'zh' ? '持续学习，持续发布。' : 'Always learning, always shipping.'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                  <a
                    href={PROFILE.links.vetra}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[#6C5CE7]/12 px-3 py-1 font-semibold text-[#5A4AD1] transition-colors hover:bg-[#6C5CE7] hover:text-white dark:text-[#B2A7FA]"
                  >
                    Vetra UI
                  </a>
                  <a
                    href={PROFILE.links.itch}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[#E85D4A]/12 px-3 py-1 font-semibold text-[#D44A37] transition-colors hover:bg-[#E85D4A] hover:text-white dark:text-[#F89687]"
                  >
                    itch.io
                  </a>
                  <a
                    href={PROFILE.links.devto}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 transition-colors hover:text-[var(--text-primary)]"
                  >
                    dev.to
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 transition-colors hover:text-[var(--text-primary)]"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.eido}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 transition-colors hover:text-[var(--text-primary)]"
                  >
                    Eido
                  </a>
                  <a
                    href={PROFILE.links.twitter}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 transition-colors hover:text-[var(--text-primary)]"
                  >
                    X
                  </a>
                  <a
                    href={PROFILE.links.email}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-3 py-1 transition-colors hover:text-[var(--text-primary)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                </div>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  )
}
