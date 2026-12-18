import React, { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Rss, Search } from 'lucide-react'
import { Navbar, NavTab } from './components/Navbar'
import { PostView } from './components/PostView'
import { getAllPosts, getPostBySlug, getRelatedPosts, BlogPost } from './lib/posts'
import {
  GITHUB_EXPERIMENTS,
  INDIE_GAMES,
  Lang,
  OPEN_SOURCE_PRS,
  PROFILE,
  DRAGONBENCH,
  RESUME_SUMMARY,
  STORE_ITEMS,
  TECH_STACK,
} from './data/profile'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from './site.config'

type WritingCategory = 'all' | 'wechat' | 'tech' | 'games-ai'
type StoreFilter = 'all' | 'free' | 'template'

interface RouteState {
  tab: NavTab
  slug: string | null
}

function parsePathname(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const postMatch = clean.match(/^\/posts\/([^/]+)$/)
  if (postMatch) {
    return { tab: 'writing', slug: decodeURIComponent(postMatch[1]) }
  }
  if (clean === '/writing') return { tab: 'writing', slug: null }
  if (clean === '/projects') return { tab: 'projects', slug: null }
  if (clean === '/products') return { tab: 'products', slug: null }
  return { tab: 'home', slug: null }
}

function resolveLegacyHash(hash: string): string | null {
  if (!hash) return null
  const postMatch = hash.match(/^#\/post\/([^/?#]+)/)
  if (postMatch) return `/posts/${encodeURIComponent(decodeURIComponent(postMatch[1]))}/`
  if (hash === '#/archive') return '/writing/'
  if (hash === '#/projects') return '/projects/'
  if (hash === '#/store') return '/products/'
  if (hash === '#/') return '/'
  return null
}

function matchesCategory(post: BlogPost, cat: WritingCategory): boolean {
  if (cat === 'all') return true
  const tagSet = post.tags.map((t) => t.toLowerCase())
  if (cat === 'wechat') {
    return post.tags.includes('历史与商业')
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
  return !matchesCategory(post, 'wechat') && !matchesCategory(post, 'games-ai')
}

function handleSpaLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  onNavigatePath: (path: string) => void
) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  onNavigatePath(href)
}

export default function App() {
  const allPosts = useMemo(() => getAllPosts(), [])

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('elysianx-theme') === 'dark'
    } catch {
      return false
    }
  })

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('elysianx-lang')
      if (saved === 'en' || saved === 'zh') return saved
    } catch {
      // ignore
    }
    return 'zh'
  })

  const [route, setRoute] = useState<RouteState>(() => {
    const legacy = resolveLegacyHash(window.location.hash)
    if (legacy) {
      window.history.replaceState(null, '', legacy)
      return parsePathname(legacy)
    }
    return parsePathname(window.location.pathname)
  })

  const [writingCategory, setWritingCategory] = useState<WritingCategory>('all')
  const [storeFilter, setStoreFilter] = useState<StoreFilter>('all')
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
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname))
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateTo = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path)
    }
    setRoute(parsePathname(path))
    window.scrollTo({ top: 0 })
  }

  useEffect(() => {
    if (route.tab === 'projects' && window.location.hash === '#dragonbench')
      document.getElementById('dragonbench')?.scrollIntoView()
  }, [route.tab])

  const activePost = route.slug ? getPostBySlug(route.slug) : undefined
  const relatedPosts = useMemo(
    () => (activePost ? getRelatedPosts(activePost, allPosts, 3) : []),
    [activePost, allPosts]
  )

  useEffect(() => {
    let title = SITE_TITLE
    let description = SITE_DESCRIPTION
    let canonicalPath = '/'

    if (activePost) {
      title = `${activePost.title} — ElysianX`
      description = activePost.summary || SITE_DESCRIPTION
      canonicalPath = `/posts/${encodeURIComponent(activePost.slug)}/`
    } else if (route.tab === 'writing') {
      title = lang === 'zh' ? '文章归档 — ElysianX' : 'Writing — ElysianX'
      canonicalPath = '/writing/'
    } else if (route.tab === 'projects') {
      title = lang === 'zh' ? '项目与简历 — ElysianX' : 'Projects & Resume — ElysianX'
      canonicalPath = '/projects/'
    } else if (route.tab === 'products') {
      title = lang === 'zh' ? '资源与商店 — ElysianX' : 'Products — ElysianX'
      canonicalPath = '/products/'
    }

    document.title = title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', description)

    let canonEl = document.querySelector('link[rel="canonical"]')
    if (!canonEl) {
      canonEl = document.createElement('link')
      canonEl.setAttribute('rel', 'canonical')
      document.head.appendChild(canonEl)
    }
    canonEl.setAttribute('href', `${SITE_URL}${canonicalPath}`)
  }, [activePost, route.tab, lang])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('elysianx138@gmail.com').catch(() => {})
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allPosts.filter((post) => {
      if (!matchesCategory(post, writingCategory)) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [allPosts, writingCategory, searchQuery])

  const filteredStoreItems = useMemo(() => {
    if (storeFilter === 'all') return STORE_ITEMS
    return STORE_ITEMS.filter((item) => item.category === storeFilter)
  }, [storeFilter])

  const latestPosts = useMemo(() => allPosts.slice(0, 5), [allPosts])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeTab={route.tab}
        isPostView={Boolean(activePost)}
        onNavigatePath={navigateTo}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
      />

      <main className="flex-1">
        {activePost ? (
          <PostView
            post={activePost}
            relatedPosts={relatedPosts}
            lang={lang}
            onNavigatePath={navigateTo}
          />
        ) : route.tab === 'home' ? (
          <div className="mx-auto max-w-4xl px-5 py-12">
            {/* Hero / Identity */}
            <section className="border-b border-[var(--border-soft)] pb-10">
              <div className="flex items-center gap-4">
                <img
                  src="/avatar.jpg"
                  alt="elysianx"
                  className="h-14 w-14 rounded-full border border-[var(--border-soft)] object-cover"
                />
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-1 font-mono-code text-xs text-[var(--text-muted)]">
                    {PROFILE.tagline[lang]}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.bio[lang]}
              </p>
              <a href="/projects/#dragonbench" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-coral)] hover:underline underline-offset-4">
                <span className="size-2 shrink-0 rounded-full bg-current" />
                {PROFILE.status[lang]} →
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
                <a
                  href="/projects/"
                  onClick={(e) => handleSpaLinkClick(e, '/projects/', navigateTo)}
                  className="rounded-md bg-[var(--text-primary)] px-3.5 py-1.5 font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-85"
                >
                  {lang === 'zh' ? '项目与简历' : 'Projects & CV'}
                </a>
                <a
                  href="/products/"
                  onClick={(e) => handleSpaLinkClick(e, '/products/', navigateTo)}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  {lang === 'zh' ? '获取资源 / 模板' : 'Resources & Store'}
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] px-3 py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/rss.xml"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] px-3 py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Rss className="h-3.5 w-3.5" /> RSS
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-soft)] px-3 py-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      <span>{lang === 'zh' ? '已复制邮箱' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'zh' ? '联系邮箱' : 'Email'}</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Latest Writing */}
            <section className="border-b border-[var(--border-soft)] py-10">
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {lang === 'zh' ? '最新文章' : 'Latest Writing'}
                </h2>
                <a
                  href="/writing/"
                  onClick={(e) => handleSpaLinkClick(e, '/writing/', navigateTo)}
                  className="text-sm text-[var(--accent-coral)] hover:underline"
                >
                  {lang === 'zh' ? `全部 (${allPosts.length}) →` : `All (${allPosts.length}) →`}
                </a>
              </div>

              <ul className="divide-y divide-[var(--border-soft)]">
                {latestPosts.map((post) => (
                  <li key={post.slug} className="py-3.5">
                    <a
                      href={`/posts/${encodeURIComponent(post.slug)}/`}
                      onClick={(e) =>
                        handleSpaLinkClick(
                          e,
                          `/posts/${encodeURIComponent(post.slug)}/`,
                          navigateTo
                        )
                      }
                      className="group block"
                    >
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-coral)]">
                          {post.title}
                        </span>
                        <span className="shrink-0 font-mono-code text-xs text-[var(--text-muted)]">
                          {post.date}
                        </span>
                      </div>
                      {post.summary && (
                        <p className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">
                          {post.summary}
                        </p>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Selected Projects & Products */}
            <section className="grid gap-10 py-10 md:grid-cols-2">
              <div>
                <div className="mb-4 flex items-baseline justify-between">
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {lang === 'zh' ? '代表项目' : 'Selected Projects'}
                  </h2>
                  <a
                    href="/projects/"
                    onClick={(e) => handleSpaLinkClick(e, '/projects/', navigateTo)}
                    className="text-sm text-[var(--accent-coral)] hover:underline"
                  >
                    {lang === 'zh' ? '完整履历 →' : 'Resume & PRs →'}
                  </a>
                </div>
                <div className="space-y-3">
                  <a href="/projects/#dragonbench" className="block rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-4 hover:border-[var(--accent-coral)]">
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      DragonBench <span className="text-xs text-[var(--accent-coral)]">{lang === 'zh' ? '正在开发 →' : 'In progress →'}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{lang === 'zh' ? '四个智能体如何在 Minecraft 中合作击败末影龙？' : 'How can four agents work together to defeat the Ender Dragon in Minecraft?'}</p>
                  </a>
                  {GITHUB_EXPERIMENTS.slice(0, 4).map((proj) => (
                    <a
                      key={proj.name}
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--text-muted)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--text-primary)]">{proj.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{proj.desc[lang]}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-baseline justify-between">
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {lang === 'zh' ? '资源与工具' : 'Resources & Store'}
                  </h2>
                  <a
                    href="/products/"
                    onClick={(e) => handleSpaLinkClick(e, '/products/', navigateTo)}
                    className="text-sm text-[var(--accent-coral)] hover:underline"
                  >
                    {lang === 'zh' ? '全部商品 →' : 'All Products →'}
                  </a>
                </div>
                <div className="space-y-3">
                  {STORE_ITEMS.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {item.title[lang]}
                        </span>
                        <span className="shrink-0 rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-xs text-[var(--text-secondary)]">
                          {item.priceLabel[lang]}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.desc[lang]}</p>
                      <div className="mt-2.5 flex gap-3 text-xs">
                        <a
                          href={item.primaryCta.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[var(--accent-coral)] hover:underline"
                        >
                          {item.primaryCta.label[lang]} →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ) : route.tab === 'writing' ? (
          <div className="mx-auto max-w-4xl px-5 py-10">
            <header className="border-b border-[var(--border-soft)] pb-6">
              <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {lang === 'zh' ? '文章归档' : 'Writing'}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {lang === 'zh'
                  ? '全站公开文章，覆盖 C++ / Linux 系统笔记、商业历史专栏与独立游戏开发复盘。'
                  : 'All essays on C++/Linux systems engineering, financial history, and indie game tooling.'}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { value: 'all', label: lang === 'zh' ? `全部 (${allPosts.length})` : `All (${allPosts.length})` },
                      { value: 'wechat', label: lang === 'zh' ? '历史与商业' : 'History & Business' },
                      { value: 'tech', label: lang === 'zh' ? 'C++ 与系统' : 'C++ & Systems' },
                      { value: 'games-ai', label: lang === 'zh' ? '游戏与 AI' : 'Games & AI' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setWritingCategory(opt.value)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        writingCategory === opt.value
                          ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                          : 'border border-[var(--border-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'zh' ? '搜索标题或关键词...' : 'Search posts...'}
                    className="w-full rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] py-1.5 pr-3 pl-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-coral)] focus:outline-none sm:w-56"
                  />
                </div>
              </div>
            </header>

            <ul className="divide-y divide-[var(--border-soft)]">
              {filteredPosts.map((post) => (
                <li key={post.slug} className="py-5">
                  <a
                    href={`/posts/${encodeURIComponent(post.slug)}/`}
                    onClick={(e) =>
                      handleSpaLinkClick(
                        e,
                        `/posts/${encodeURIComponent(post.slug)}/`,
                        navigateTo
                      )
                    }
                    className="group block"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h2 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-coral)]">
                        {post.title}
                      </h2>
                      <span className="shrink-0 font-mono-code text-xs text-[var(--text-muted)]">
                        {post.date} · {post.readingTime}
                      </span>
                    </div>
                    {post.summary && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {post.summary}
                      </p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </a>
                </li>
              ))}
              {filteredPosts.length === 0 && (
                <li className="py-12 text-center text-sm text-[var(--text-muted)]">
                  {lang === 'zh' ? '没有匹配的文章。' : 'No matching posts.'}
                </li>
              )}
            </ul>
          </div>
        ) : route.tab === 'projects' ? (
          <div className="mx-auto max-w-4xl space-y-12 px-5 py-10">
            <header className="border-b border-[var(--border-soft)] pb-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                    {lang === 'zh' ? '项目与工程履历' : 'Projects & Resume'}
                  </h1>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {lang === 'zh'
                      ? '可验证的开源代码、上线产品、独立游戏与系统工程笔记。'
                      : 'Proof-of-work summary: shipped software, merged open-source PRs, and indie games.'}
                  </p>
                </div>
                <a
                  href="mailto:elysianx138@gmail.com"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <Mail className="h-4 w-4" />
                  elysianx138@gmail.com
                </a>
              </div>
            </header>

            <section id="dragonbench" className="scroll-mt-24 border-l-2 border-[var(--accent-coral)] pl-5">
              <p className="text-sm font-medium text-[var(--accent-coral)]">{DRAGONBENCH.label[lang]}</p>
              <h2 className="mt-2 font-display text-xl font-bold">{DRAGONBENCH.title[lang]}</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--text-secondary)]">{DRAGONBENCH.detail[lang]}</p>
              <a className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4" href="https://github.com/elysianx138/Multi-Agent-MC-Community" target="_blank" rel="noopener noreferrer">
                {lang === 'zh' ? 'GitHub 私有仓库（仅限获邀成员）' : 'GitHub · Private repository (members only)'} <ArrowUpRight className="size-4" />
              </a>
            </section>

            {/* Scannable Resume / Proof of Work */}
            <section>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {lang === 'zh' ? '能力摘要（CV）' : 'Resume Summary'}
              </h2>
              <div className="mt-4 divide-y divide-[var(--border-soft)] rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)]">
                {RESUME_SUMMARY.map((row) => (
                  <div key={row.label.en} className="grid gap-2 p-4 sm:grid-cols-[120px_1fr]">
                    <div className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                      {row.label[lang]}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {row.title[lang]}
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {row.detail[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Open Source Projects */}
            <section>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {lang === 'zh' ? '开源与自研项目' : 'Engineering Projects'}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {GITHUB_EXPERIMENTS.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-4"
                  >
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">{item.name}</div>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {item.desc[lang]}
                      </p>
                    </div>
                    <div className="mt-3 flex gap-4 text-xs">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent-coral)] hover:underline"
                      >
                        {item.name === 'Eido' ? 'Demo' : 'GitHub'} <ArrowUpRight className="h-3 w-3" />
                      </a>
                      {item.demoUrl && (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          Demo <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Merged PRs */}
            <section>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {lang === 'zh' ? '社区开源贡献（PR）' : 'Open Source Contributions'}
              </h2>
              <ul className="mt-4 divide-y divide-[var(--border-soft)] rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)]">
                {OPEN_SOURCE_PRS.map((pr) => (
                  <li key={pr.repo} className="p-4">
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                    >
                      <div>
                        <span className="font-mono-code text-sm font-semibold text-[var(--text-primary)]">
                          {pr.repo}
                        </span>
                        {pr.stars && (
                          <span className="ml-2 font-mono-code text-xs text-[var(--text-muted)]">
                            ★ {pr.stars}
                          </span>
                        )}
                        <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{pr.pr}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Indie Games & Tech Stack */}
            <section className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {lang === 'zh' ? '独立小游戏' : 'Indie Games'}
                </h2>
                <div className="mt-4 space-y-3">
                  {INDIE_GAMES.map((g) => (
                    <a
                      key={g.title}
                      href={g.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-4 hover:border-[var(--text-muted)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[var(--text-primary)]">{g.title}</span>
                        <span className="font-mono-code text-xs text-[var(--text-muted)]">
                          {g.tag[lang]}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{g.desc[lang]}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {lang === 'zh' ? '技术栈' : 'Tech Stack'}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Products / Commercial Store */
          <div className="mx-auto max-w-4xl px-5 py-10">
            <header className="border-b border-[var(--border-soft)] pb-6">
              <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {lang === 'zh' ? '资源与商业产品' : 'Products & Resources'}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {lang === 'zh'
                  ? '可直接使用的开源工具、开发模板与后续上线的数字产品。'
                  : 'Open-source tools, production starter templates, and digital resources.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {(
                  [
                    { value: 'all', label: lang === 'zh' ? '全部' : 'All' },
                    { value: 'template', label: lang === 'zh' ? '商业模板' : 'Commercial' },
                    { value: 'free', label: lang === 'zh' ? '免费开源' : 'Free & Open Source' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStoreFilter(opt.value)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      storeFilter === opt.value
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                        : 'border border-[var(--border-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </header>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {filteredStoreItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs text-[var(--text-muted)]">
                        {item.badge[lang]}
                      </span>
                      <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                        {item.priceLabel[lang]}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                      {item.title[lang]}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.desc[lang]}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {item.highlights[lang].map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[var(--accent-coral)]">·</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {item.buyNote && (
                      <p className="mt-4 rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 text-xs text-[var(--text-secondary)]">
                        {item.buyNote[lang]}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[var(--border-soft)] pt-4">
                    <a
                      href={item.primaryCta.url}
                      target={item.primaryCta.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.primaryCta.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-canvas)] hover:opacity-85"
                    >
                      {item.primaryCta.label[lang]}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {item.secondaryCta && (
                      <a
                        href={item.secondaryCta.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] px-3.5 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                      >
                        {item.secondaryCta.label[lang]}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--border-soft)] py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} elysianx · Built with static HTML &amp; Markdown</span>
          <div className="flex flex-wrap gap-4">
            <a href="/rss.xml" className="hover:text-[var(--text-primary)]">
              RSS
            </a>
            <a href="/sitemap.xml" className="hover:text-[var(--text-primary)]">
              Sitemap
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)]">
              GitHub
            </a>
            <a href={PROFILE.links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)]">
              X
            </a>
            <a href={PROFILE.links.devto} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)]">
              dev.to
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
