import React, { useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Gamepad2, ArrowUpRight, Heart } from 'lucide-react'
import { BlogPost } from '../lib/posts'
import { PROFILE } from '../data/profile'

interface PostViewProps {
  post: BlogPost
  onBack: () => void
}

export const PostView: React.FC<PostViewProps> = ({ post, onBack }) => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  const [claps, setClaps] = useState(() => {
    try {
      return Number(localStorage.getItem(`claps:${post.slug}`) || 0)
    } catch {
      return 0
    }
  })
  const [burstKey, setBurstKey] = useState(0)

  const handleClap = () => {
    const next = claps + 1
    setClaps(next)
    setBurstKey((k) => k + 1)
    try {
      localStorage.setItem(`claps:${post.slug}`, String(next))
    } catch {
      // ignore storage errors
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
      className="relative mx-auto max-w-3xl px-5 pt-28 pb-24"
    >
      {/* Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-1 origin-left bg-gradient-to-r from-[#E85D4A] via-[#6C5CE7] to-[#3D9970]"
      />

      {/* Back Button */}
      <motion.button
        type="button"
        onClick={onBack}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.96 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] shadow-sm transition-colors hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Studio
      </motion.button>

      {/* Header */}
      <header className="mb-10">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-3xl">{post.coverEmoji}</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
          {post.summary}
        </p>

        <div className="mt-6 flex items-center gap-5 border-y border-[var(--border-soft)] py-3.5 text-sm text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {post.readingTime}
          </span>
          <span className="ml-auto inline-flex items-center gap-2 font-mono-code text-xs">
            <img
              src="./avatar.jpg"
              alt="elysianx"
              className="h-5 w-5 rounded-full border border-[var(--border-soft)] object-cover"
            />
            by @elysianx
          </span>
        </div>
      </header>

      {/* Markdown Body */}
      <div
        className="prose-creator"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* Interactive Applause & Eido Footer Card */}
      <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:flex-row">
        <div className="flex items-center gap-4">
          <div className="relative">
            <motion.button
              type="button"
              onClick={handleClap}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.88 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E85D4A]/12 text-[#E85D4A] transition-colors hover:bg-[#E85D4A] hover:text-white"
            >
              <Heart className={`h-6 w-6 ${claps > 0 ? 'fill-current' : ''}`} />
            </motion.button>
            <AnimatePresence>
              {burstKey > 0 && (
                <motion.span
                  key={burstKey}
                  initial={{ opacity: 1, y: 0, scale: 0.7 }}
                  animate={{ opacity: 0, y: -36, scale: 1.25 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65 }}
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 font-mono-code text-sm font-bold text-[#E85D4A]"
                >
                  +1 ✨
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div>
            <div className="font-display text-lg font-bold text-[var(--text-primary)]">
              Enjoyed this note?
            </div>
            <div className="text-sm text-[var(--text-muted)]">
              {claps > 0 ? `You sent ${claps} warm sparks!` : 'Tap the heart to leave a spark.'}
            </div>
          </div>
        </div>

        <a
          href={PROFILE.links.itch}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E85D4A] to-[#F27260] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-105"
        >
          <Gamepad2 className="h-4 w-4" />
          Play My Games on itch.io
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  )
}
