import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

interface NavbarProps {
  activeSection: string
  onNavigate: (section: string) => void
  isDark: boolean
  onToggleTheme: () => void
  isPostView: boolean
}

const NAV_ITEMS = [
  { id: 'home', label: 'Studio' },
  { id: 'games', label: 'Games' },
  { id: 'writing', label: 'Writing' },
  { id: 'lab', label: 'Lab' },
]

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
  isPostView,
}) => {
  const [hkTime, setHkTime] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Hong_Kong',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setHkTime(str)
      } catch {
        setHkTime('HKT')
      }
    }
    update()
    const timer = setInterval(update, 15000)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed top-4 right-0 left-0 z-50 flex justify-center px-4"
    >
      <nav className="flex w-full max-w-4xl items-center justify-between rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)]/85 px-3 py-2 shadow-[var(--shadow-card)] backdrop-blur-xl">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2.5 rounded-full px-2.5 py-1 text-left transition-opacity hover:opacity-85"
        >
          <motion.span
            whileHover={{ rotate: 18, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#E85D4A] to-[#6C5CE7] text-sm font-bold text-white shadow-sm"
          >
            e
          </motion.span>
          <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
            elysianx
          </span>
          {hkTime && (
            <span className="hidden items-center gap-1.5 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)] sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-sage)]" />
              HK {hkTime}
            </span>
          )}
        </button>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = !isPostView && activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative isolate rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-full bg-[var(--bg-subtle)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}

          <a
            href={PROFILE.links.itch}
            target="_blank"
            rel="noopener"
            className="ml-1 hidden items-center gap-1 rounded-full bg-[#E85D4A]/12 px-3.5 py-1.5 text-sm font-semibold text-[#D44A37] transition-all hover:bg-[#E85D4A] hover:text-white dark:text-[#F89687] dark:hover:text-white sm:inline-flex"
          >
            itch.io
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Theme Toggle */}
          <motion.button
            type="button"
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.9 }}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4 text-amber-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4 text-[#57534E]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>
    </motion.header>
  )
}
