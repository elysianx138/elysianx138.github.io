import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, ArrowUpRight } from 'lucide-react'
import {
  GlassTabs,
  GlassButton,
  GlassPopover,
  GlassPopoverTrigger,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverDescription,
  GlassPopoverClose,
  toast,
} from './liquid-glass'
import { PROFILE } from '../data/profile'

interface NavbarProps {
  activeSection: string
  onNavigate: (section: string) => void
  isDark: boolean
  onToggleTheme: () => void
  isPostView: boolean
}

const NAV_OPTIONS = [
  { value: 'home', label: 'Studio' },
  { value: 'games', label: 'Games' },
  { value: 'writing', label: 'Writing' },
  { value: 'lab', label: 'Lab' },
] as const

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
      className="fixed top-4 right-0 left-0 z-50 flex justify-center px-4 sm:px-8 lg:px-12"
    >
      <nav className="flex w-full max-w-[1440px] items-center justify-between gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)]/80 px-4 py-2 shadow-[var(--shadow-card)] backdrop-blur-xl">
        {/* Brand + Morphing Dynamic Island Status Pill */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-2.5 rounded-full px-2 py-1 text-left transition-opacity hover:opacity-85"
          >
            <motion.img
              src="./avatar.jpg"
              alt="elysianx avatar"
              whileHover={{ rotate: 10, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="h-8 w-8 rounded-full border border-[var(--border-soft)] object-cover shadow-sm"
            />
            <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
              elysianx
            </span>
          </button>

          {hkTime && (
            <div className="hidden md:block">
              <GlassPopover from="top">
                <GlassPopoverTrigger className="h-7 gap-1.5 px-2.5 font-mono-code text-[11px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-sage)]" />
                  HK {hkTime}
                </GlassPopoverTrigger>
                <GlassPopoverContent over="edge" side="bottom" className="w-64 p-4">
                  <GlassPopoverTitle className="text-sm font-semibold">
                    elysianx · Hong Kong 🇭🇰
                  </GlassPopoverTitle>
                  <GlassPopoverDescription className="mt-1 text-xs opacity-75">
                    {PROFILE.status}
                  </GlassPopoverDescription>
                  <div className="mt-3 flex flex-col gap-2">
                    <GlassPopoverClose
                      variant="solid"
                      onClick={() => {
                        navigator.clipboard?.writeText('elysianx138@gmail.com').catch(() => {})
                        toast.success('Email Copied', {
                          description: 'elysianx138@gmail.com',
                        })
                      }}
                    >
                      Copy Email Address
                    </GlassPopoverClose>
                    <GlassPopoverClose
                      variant="quiet"
                      onClick={() =>
                        toast('Always learning, always shipping ✨', {
                          description: 'Built with React 19 & WebGL2 Liquid Glass',
                        })
                      }
                    >
                      Say Hi (Ripple Wave)
                    </GlassPopoverClose>
                  </div>
                </GlassPopoverContent>
              </GlassPopover>
            </div>
          )}
        </div>

        {/* Liquid Glass Travelling Lens Nav */}
        <div className="flex items-center gap-2">
          <GlassTabs
            aria-label="Primary navigation"
            size="sm"
            value={isPostView ? null : activeSection}
            onValueChange={(val) => onNavigate(val)}
            options={NAV_OPTIONS}
            highlightClassName="bg-white dark:bg-neutral-700"
          />

          <div className="hidden sm:block">
            <GlassButton
              asChild
              material="tinted"
              size="sm"
              icon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="bg-[#E85D4A] text-white"
            >
              <a href={PROFILE.links.itch} target="_blank" rel="noopener">
                itch.io
              </a>
            </GlassButton>
          </div>

          {/* Theme Toggle */}
          <motion.button
            type="button"
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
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
