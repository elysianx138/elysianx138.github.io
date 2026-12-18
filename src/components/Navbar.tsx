import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Lang } from '../data/profile'

export type NavTab = 'home' | 'writing' | 'projects' | 'products'

interface NavbarProps {
  activeTab: NavTab
  isPostView: boolean
  onNavigatePath: (path: string) => void
  isDark: boolean
  onToggleTheme: () => void
  lang: Lang
  onToggleLang: () => void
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

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  isPostView,
  onNavigatePath,
  isDark,
  onToggleTheme,
  lang,
  onToggleLang,
}) => {
  const navItems: { tab: NavTab; href: string; label: string }[] =
    lang === 'zh'
      ? [
          { tab: 'home', href: '/', label: '首页' },
          { tab: 'writing', href: '/writing/', label: '文章' },
          { tab: 'projects', href: '/projects/', label: '项目' },
          { tab: 'products', href: '/products/', label: '资源' },
        ]
      : [
          { tab: 'home', href: '/', label: 'Home' },
          { tab: 'writing', href: '/writing/', label: 'Writing' },
          { tab: 'projects', href: '/projects/', label: 'Projects' },
          { tab: 'products', href: '/products/', label: 'Resources' },
        ]

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3.5"
      >
        <a
          href="/"
          onClick={(e) => handleSpaLinkClick(e, '/', onNavigatePath)}
          className="flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] no-underline hover:opacity-80"
        >
          <img
            src="/avatar.jpg"
            alt="elysianx"
            className="h-7 w-7 rounded-full border border-[var(--border-soft)] object-cover"
          />
          <span className="font-display text-base font-bold tracking-tight">ElysianX</span>
        </a>

        <div className="flex min-w-0 items-center gap-1 overflow-x-auto sm:gap-2">
          {navItems.filter(item => item.tab !== 'home').map((item) => {
            const active = isPostView ? item.tab === 'writing' : activeTab === item.tab
            return (
              <a
                key={item.tab}
                href={item.href}
                onClick={(e) => handleSpaLinkClick(e, item.href, onNavigatePath)}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                  active
                    ? 'font-semibold text-[var(--accent-coral)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="cursor-pointer rounded-md border border-[var(--border-soft)] px-2 py-1 font-mono-code text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[var(--border-soft)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
