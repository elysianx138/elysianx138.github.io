import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, ArrowUpRight, Languages } from 'lucide-react'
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
import { PROFILE, Lang } from '../data/profile'

export type NavTab = 'home' | 'store' | 'projects' | 'archive'

interface NavbarProps {
  activeTab: NavTab
  onNavigate: (tab: NavTab) => void
  isDark: boolean
  onToggleTheme: () => void
  lang: Lang
  onToggleLang: () => void
  isPostView: boolean
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  isDark,
  onToggleTheme,
  lang,
  onToggleLang,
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

  const navOptions: { value: NavTab; label: string }[] =
    lang === 'zh'
      ? [
          { value: 'home', label: '首页' },
          { value: 'store', label: '资源商店' },
          { value: 'projects', label: '作品履历' },
          { value: 'archive', label: '内容归档' },
        ]
      : [
          { value: 'home', label: 'Home' },
          { value: 'store', label: 'Resources' },
          { value: 'projects', label: 'Projects' },
          { value: 'archive', label: 'Archive' },
        ]

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed top-3.5 right-0 left-0 z-50 flex justify-center px-3 sm:px-6 lg:px-10"
    >
      <nav className="flex w-full max-w-[1440px] items-center justify-between gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)]/85 px-3 py-1.5 shadow-[var(--shadow-card)] backdrop-blur-xl sm:px-4 sm:py-2">
        {/* Brand + Dynamic Island Status Pill */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-2 rounded-full px-1.5 py-0.5 text-left transition-opacity hover:opacity-85"
          >
            <motion.img
              src="./avatar.jpg"
              alt="elysianx avatar"
              whileHover={{ rotate: 10, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="h-8 w-8 rounded-full border border-[var(--border-soft)] object-cover shadow-sm"
            />
            <span className="font-display hidden text-base font-bold tracking-tight text-[var(--text-primary)] sm:inline">
              elysianx
            </span>
          </button>

          {hkTime && (
            <div className="hidden lg:block">
              <GlassPopover from="top">
                <GlassPopoverTrigger className="h-7 gap-1.5 px-2.5 font-mono-code text-[11px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-sage)]" />
                  HK {hkTime}
                </GlassPopoverTrigger>
                <GlassPopoverContent over="edge" side="bottom" className="w-64 p-4">
                  <GlassPopoverTitle className="text-sm font-semibold">
                    {lang === 'zh' ? 'elysianx · 香港 🇭🇰' : 'elysianx · Hong Kong 🇭🇰'}
                  </GlassPopoverTitle>
                  <GlassPopoverDescription className="mt-1 text-xs opacity-75">
                    {PROFILE.status[lang]}
                  </GlassPopoverDescription>
                  <div className="mt-3 flex flex-col gap-2">
                    <GlassPopoverClose
                      variant="solid"
                      onClick={() => {
                        navigator.clipboard?.writeText('elysianx138@gmail.com').catch(() => {})
                        toast.success(lang === 'zh' ? '已复制邮箱' : 'Email Copied', {
                          description: 'elysianx138@gmail.com',
                        })
                      }}
                    >
                      {lang === 'zh' ? '复制联系邮箱' : 'Copy Email Address'}
                    </GlassPopoverClose>
                    <GlassPopoverClose
                      variant="quiet"
                      onClick={() =>
                        toast(
                          lang === 'zh'
                            ? '持续学习，持续发布 ✨'
                            : 'Always learning, always shipping ✨',
                          {
                            description: 'WebGL2 Liquid Glass · Dynamic Island',
                          }
                        )
                      }
                    >
                      {lang === 'zh' ? '打个招呼（液态波纹）' : 'Say Hi (Ripple Wave)'}
                    </GlassPopoverClose>
                  </div>
                </GlassPopoverContent>
              </GlassPopover>
            </div>
          )}
        </div>

        {/* Center Liquid Glass Travelling Lens Multi-View Nav */}
        <div className="min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <GlassTabs<NavTab>
            aria-label="Primary navigation"
            size="sm"
            value={isPostView ? null : activeTab}
            onValueChange={(val) => onNavigate(val)}
            options={navOptions}
            highlightClassName="bg-white dark:bg-neutral-700"
          />
        </div>

        {/* Right Actions: Vetra-UI CTA + CN/EN Toggle + Theme Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden md:block">
            <GlassButton
              asChild
              material="tinted"
              size="sm"
              icon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="bg-[#6C5CE7] text-white"
            >
              <a href={PROFILE.links.vetra} target="_blank" rel="noopener">
                Vetra-UI
              </a>
            </GlassButton>
          </div>

          {/* Bilingual CN/EN Switch */}
          <motion.button
            type="button"
            aria-label="Toggle language"
            onClick={onToggleLang}
            whileTap={{ scale: 0.92 }}
            className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2.5 font-mono-code text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-coral)]/50"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--accent-coral)]" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            type="button"
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.9 }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-coral)]/50"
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
                  <Moon className="h-4 w-4 text-slate-700" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>
    </motion.header>
  )
}
