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
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { TiltCard } from './components/TiltCard'
import { DeskStickers } from './components/DeskStickers'
import { PostView } from './components/PostView'
import { GlassButton, GlassTabs, GlassBadge, GlassToaster, toast } from './components/liquid-glass'
import { getAllPosts, getPostBySlug, BlogPost } from './lib/posts'
import {
  PROFILE,
  INDIE_GAMES,
  OPEN_SOURCE_PRS,
  GITHUB_EXPERIMENTS,
  TECH_STACK,
} from './data/profile'

const ACCENT_MAP: Record<BlogPost['accent'], string> = {
  coral: 'bg-[#E85D4A]/12 text-[#D44A37] dark:text-[#F89687]',
  eido: 'bg-[#6C5CE7]/12 text-[#5A4AD1] dark:text-[#B2A7FA]',
  sage: 'bg-[#2F855A]/12 text-[#236B46] dark:text-[#7CE0A8]',
  amber: 'bg-[#D97706]/12 text-[#B45D06] dark:text-[#FCD34D]',
}

function getSlugFromHash(): string | null {
  const hash = window.location.hash
  const match = hash.match(/^#\/post\/([^/?#]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export default function App() {
  const allPosts = useMemo(() => getAllPosts(), [])
  const allTags = useMemo(() => {
    const set = new Set<string>()
    allPosts.forEach((p) => p.tags.forEach((t) => set.add(t)))
    return ['All', ...Array.from(set)]
  }, [allPosts])

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('elysianx-theme')
      if (saved) return saved === 'dark'
    } catch {
      // ignore
    }
    return false
  })

  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => getSlugFromHash())
  const [selectedTag, setSelectedTag] = useState('All')
  const [activeSection, setActiveSection] = useState('home')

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
    const onHashChange = () => {
      setSelectedSlug(getSlugFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openPost = (slug: string) => {
    window.location.hash = `#/post/${encodeURIComponent(slug)}`
    setSelectedSlug(slug)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closePost = () => {
    if (window.location.hash) {
      history.pushState('', document.title, window.location.pathname + window.location.search)
    }
    setSelectedSlug(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigate = (section: string) => {
    setActiveSection(section)
    if (selectedSlug) {
      closePost()
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const activePost = selectedSlug ? getPostBySlug(selectedSlug) : undefined
  const filteredPosts =
    selectedTag === 'All'
      ? allPosts
      : allPosts.filter((p) => p.tags.includes(selectedTag))

  return (
    <div className="paper-grain relative min-h-screen overflow-x-clip">
      {/* Apple Dynamic Island Style Liquid Ripple Toaster */}
      <GlassToaster side="top" align="center" gather title="elysianx · Studio" />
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
          className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-[#D97706]/8 blur-[120px] dark:bg-[#6C5CE7]/12"
        />
        <motion.div
          animate={{ x: [0, 30, -30, 0], y: [0, -20, 30, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[#2F855A]/8 blur-[100px] dark:bg-[#2F855A]/10"
        />
      </div>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() =>
          setIsDark((d) => {
            const next = !d
            toast(next ? 'Midnight Studio' : 'Warm Paper Mode', {
              description: next ? 'Dark theme enabled' : 'Light theme enabled',
            })
            return next
          })
        }
        isPostView={Boolean(activePost)}
      />

      <AnimatePresence mode="wait">
        {activePost ? (
          <PostView key={activePost.slug} post={activePost} onBack={closePost} />
        ) : (
          <motion.main
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto w-full max-w-[1440px] px-5 pt-24 pb-24 sm:px-8 lg:px-12"
          >
            {/* FULL-VIEWPORT WIDESCREEN HERO */}
            <section
              id="home"
              className="grid min-h-[84vh] items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-sage)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
                  </span>
                  {PROFILE.status}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, type: 'spring', stiffness: 220, damping: 24 }}
                  className="font-display text-5xl leading-[1.08] font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl xl:text-7xl"
                >
                  Hi, I&apos;m elysianx.
                  <br />
                  I make{' '}
                  <span className="relative inline-block text-[var(--accent-coral)]">
                    cozy games &amp; notes
                    <svg
                      viewBox="0 0 320 18"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                    >
                      <motion.path
                        d="M4 12 C 80 3, 230 3, 316 11"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.85 }}
                        transition={{ delay: 0.45, duration: 0.8, ease: 'easeOut' }}
                      />
                    </svg>
                  </span>
                  .
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.45 }}
                  className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl"
                >
                  {PROFILE.bio}
                </motion.p>

                {/* Liquid Glass Hero CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.45 }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <GlassButton
                    asChild
                    material="tinted"
                    size="lg"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                    className="bg-[#E85D4A] text-white"
                  >
                    <a href={PROFILE.links.itch} target="_blank" rel="noopener">
                      <span className="inline-flex items-center gap-2">
                        <Gamepad2 className="h-4 w-4" />
                        Play My Games (itch.io)
                      </span>
                    </a>
                  </GlassButton>

                  <GlassButton
                    material="clear"
                    size="lg"
                    icon={<BookOpen className="h-4 w-4 text-[var(--accent-coral)]" />}
                    iconPosition="start"
                    onClick={() => handleNavigate('writing')}
                  >
                    Read My Articles
                  </GlassButton>

                  <GlassButton
                    asChild
                    material="clear"
                    size="lg"
                    icon={<Github className="h-4 w-4" />}
                    iconPosition="start"
                  >
                    <a href={PROFILE.links.github} target="_blank" rel="noopener">
                      GitHub
                    </a>
                  </GlassButton>
                </motion.div>

                {/* Playful Draggable Creator Desk Stickers */}
                <DeskStickers />
              </div>

              {/* Right Column: Full-Bleed Pixel Cat Studio Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.18, type: 'spring', stiffness: 200, damping: 24 }}
                className="lg:col-span-5"
              >
                <TiltCard
                  glowColor="rgba(108, 92, 231, 0.22)"
                  maxTilt={5}
                  className="relative overflow-hidden rounded-[32px] border border-[var(--border-soft)] bg-gradient-to-br from-[#1C1633] via-[#261B47] to-[#1A1328] p-6 text-white shadow-2xl sm:p-8"
                >
                  {/* Luminous blobs inside card */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#E85D4A]/35 blur-3xl"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#6C5CE7]/40 blur-3xl"
                  />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <motion.div
                      whileHover={{ rotate: -4, scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                      className="relative"
                    >
                      <img
                        src="./avatar.jpg"
                        alt="elysianx coding cat"
                        className="h-44 w-44 rounded-[28px] border-2 border-white/25 object-cover shadow-2xl sm:h-52 sm:w-52"
                      />
                      <span className="absolute -right-2 -bottom-2 rounded-full border border-white/20 bg-[#18142A]/90 px-3 py-1 font-mono-code text-xs font-semibold text-emerald-300 shadow-lg backdrop-blur-md">
                        ● ONLINE · HK
                      </span>
                    </motion.div>

                    <h2 className="font-display mt-6 text-2xl font-bold tracking-tight text-white">
                      @Elysianx1f
                    </h2>
                    <p className="mt-1 text-sm text-white/70">
                      CS Undergrad · Indie Games · Open Source
                    </p>

                    <div className="mt-6 grid w-full grid-cols-3 gap-2.5">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                        <div className="font-display text-xl font-bold text-white">3</div>
                        <div className="mt-0.5 text-[11px] text-white/60">Web Games</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                        <div className="font-display text-xl font-bold text-amber-300">6.1k+</div>
                        <div className="mt-0.5 text-[11px] text-white/60">Top PR Repo</div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                        <div className="font-display text-xl font-bold text-white">{allPosts.length}</div>
                        <div className="mt-0.5 text-[11px] text-white/60">Articles</div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </section>

            {/* 01 / FEATURED INDIE GAMES */}
            <section id="games" className="scroll-mt-28 py-8">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-coral)] uppercase">
                    01 / Playable Worlds
                  </span>
                  <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    Indie Games
                  </h2>
                </div>
                <a
                  href={PROFILE.links.itch}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-coral)]"
                >
                  @Elysianx1f on itch.io <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {INDIE_GAMES.map((game, idx) => (
                  <motion.div
                    key={game.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.08, type: 'spring', stiffness: 220, damping: 24 }}
                    className="relative"
                  >
                    {idx === 0 && (
                      <GlassBadge className="absolute -top-2.5 right-4 z-20 bg-[#E85D4A] text-white">
                        Playable
                      </GlassBadge>
                    )}
                    <TiltCard
                      glowColor="rgba(232, 93, 74, 0.14)"
                      className={`h-full bg-gradient-to-br ${game.accentBg} p-6`}
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="mb-5 flex items-center justify-between">
                            <motion.div
                              whileHover={{ rotate: [0, -14, 14, 0], scale: 1.2 }}
                              transition={{ duration: 0.45 }}
                              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-card)] text-3xl shadow-sm"
                            >
                              {game.emoji}
                            </motion.div>
                            <span
                              className={`rounded-full px-3 py-1 text-[11px] font-semibold ${game.badgeClass}`}
                            >
                              {game.tag}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                            {game.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {game.desc}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[var(--border-soft)]">
                          <a
                            href={game.url}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-coral)]"
                          >
                            Play in Browser
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 02 / WRITING & ESSAYS (PRIMARY EXPOSURE) */}
            <section id="writing" className="scroll-mt-28 py-10">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-coral)] uppercase">
                    02 / Digital Garden &amp; Essays
                  </span>
                  <div className="mt-1 flex items-center gap-3">
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      Writing
                    </h2>
                    <a
                      href={PROFILE.links.devto}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      dev.to <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Liquid Glass Tag Filter */}
                <div className="max-w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <GlassTabs
                    aria-label="Filter articles by tag"
                    size="sm"
                    value={selectedTag}
                    onValueChange={setSelectedTag}
                    options={allTags.map((tag) => ({ value: tag, label: tag }))}
                    highlightClassName="bg-white dark:bg-neutral-700"
                  />
                </div>
              </div>

              <motion.div layout className="grid gap-5 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map((post, idx) => (
                    <motion.div
                      key={post.slug}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        delay: idx * 0.05,
                        type: 'spring',
                        stiffness: 240,
                        damping: 24,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => openPost(post.slug)}
                        className="group block w-full rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-6 text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-coral)]/40 sm:p-7"
                      >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="flex items-start gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                              {post.coverEmoji}
                            </span>
                            <div>
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                {post.tags.map((t) => (
                                  <span
                                    key={t}
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ACCENT_MAP[post.accent]}`}
                                  >
                                    {t}
                                  </span>
                                ))}
                                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                                  <Clock className="h-3 w-3" />
                                  {post.readingTime}
                                </span>
                              </div>
                              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)] sm:text-2xl">
                                {post.title}
                              </h3>
                              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                                {post.summary}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                            <span className="font-mono-code text-xs text-[var(--text-muted)]">
                              {post.date}
                            </span>
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[var(--accent-coral)] group-hover:text-white">
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* 03 / LIGHTWEIGHT SIDE LAB & OPEN SOURCE */}
            <section id="lab" className="scroll-mt-28 py-8">
              <div className="mb-5">
                <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  03 / Tinker Lab
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Side Experiments &amp; Open Source
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* Subtle GitHub & Side Projects */}
                <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)]/85 p-6">
                  <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                    <FlaskConical className="h-3.5 w-3.5 text-[var(--accent-coral)]" />
                    Small Repos &amp; Experiments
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
                            <div className="text-xs text-[var(--text-secondary)]">{proj.desc}</div>
                          </div>
                        </div>
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener"
                          aria-label={`Open ${proj.name} on GitHub`}
                          className="shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Merged Open Source PRs */}
                <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)]/85 p-6">
                  <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                    <GitPullRequest className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                    Open Source PRs Merged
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
              </div>
            </section>

            {/* TECH STACK MARQUEE */}
            <section className="my-8 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)]/70 py-3">
              <div className="animate-marquee flex items-center gap-4">
                {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                  <span
                    key={`${tech}-${i}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-subtle)] px-4 py-1.5 font-mono-code text-xs font-medium text-[var(--text-secondary)]"
                  >
                    <Terminal className="h-3 w-3 text-[var(--accent-coral)]" />
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* FOOTER */}
            <footer className="mt-12 border-t border-[var(--border-soft)] pt-10">
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex items-center gap-3">
                  <img
                    src="./avatar.jpg"
                    alt="elysianx"
                    className="h-10 w-10 rounded-xl border border-[var(--border-soft)] object-cover shadow-sm"
                  />
                  <div>
                    <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                      elysianx · Hong Kong 🇭🇰
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Always learning, always shipping.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[var(--text-secondary)]">
                  <a
                    href={PROFILE.links.itch}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[#E85D4A]/12 px-3 py-1.5 font-semibold text-[#D44A37] transition-colors hover:bg-[#E85D4A] hover:text-white dark:text-[#F89687]"
                  >
                    itch.io
                  </a>
                  <a
                    href={PROFILE.links.devto}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    dev.to
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.vetra}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[#6C5CE7]/12 px-3 py-1.5 font-semibold text-[#5A4AD1] transition-colors hover:bg-[#6C5CE7] hover:text-white dark:text-[#B2A7FA]"
                  >
                    Vetra UI
                  </a>
                  <a
                    href={PROFILE.links.eido}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    Eido
                  </a>
                  <a
                    href={PROFILE.links.twitter}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    Twitter
                  </a>
                  <a
                    href={PROFILE.links.email}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-3 py-1.5 transition-colors hover:text-[var(--text-primary)]"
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
