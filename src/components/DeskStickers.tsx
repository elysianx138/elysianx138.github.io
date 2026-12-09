import React, { useRef } from 'react'
import { motion } from 'framer-motion'

const STICKERS = [
  {
    id: 'hk',
    text: '🇭🇰 Hong Kong',
    rotate: -2,
    bg: 'bg-[#FFF0ED] dark:bg-[#2F1D1A]',
    border: 'border-[#E85D4A]/30',
    color: 'text-[#C84432] dark:text-[#F89687]',
  },
  {
    id: 'drift',
    text: '🏝️ Drift Diary',
    rotate: 2,
    bg: 'bg-[#F1EEFF] dark:bg-[#241E3B]',
    border: 'border-[#6C5CE7]/35',
    color: 'text-[#5A4AD1] dark:text-[#B2A7FA]',
  },
  {
    id: 'cpp',
    text: '🐧 C++ & Linux',
    rotate: -1.5,
    bg: 'bg-[#EAF7F0] dark:bg-[#192D23]',
    border: 'border-[#2F855A]/30',
    color: 'text-[#236B46] dark:text-[#7CE0A8]',
  },
  {
    id: 'blobs',
    text: '🫧 Derpy Blobs',
    rotate: 2,
    bg: 'bg-[#FFF6E5] dark:bg-[#2E2414]',
    border: 'border-[#D97706]/30',
    color: 'text-[#B45D06] dark:text-[#FCD34D]',
  },
  {
    id: 'ship',
    text: '⚡ Always Shipping',
    rotate: -1.5,
    bg: 'bg-[var(--bg-card)]',
    border: 'border-[var(--border-soft)]',
    color: 'text-[var(--text-primary)]',
  },
]

export const DeskStickers: React.FC = () => {
  const constraintsRef = useRef<HTMLDivElement>(null)

  return (
    <div className="mt-8">
      <div className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-coral)]" />
        Creator Desk Stickers · drag &amp; toss me
      </div>
      <div
        ref={constraintsRef}
        className="relative flex min-h-[84px] flex-wrap items-center gap-x-4 gap-y-3.5 rounded-2xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-subtle)]/55 p-5"
      >
        {STICKERS.map((s, idx) => (
          <motion.div
            key={s.id}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.45}
            dragTransition={{ bounceStiffness: 420, bounceDamping: 18 }}
            initial={{ opacity: 0, y: 14, rotate: s.rotate * 2 }}
            animate={{ opacity: 1, y: 0, rotate: s.rotate }}
            transition={{
              delay: 0.25 + idx * 0.06,
              type: 'spring',
              stiffness: 320,
              damping: 20,
            }}
            whileHover={{
              scale: 1.09,
              rotate: 0,
              zIndex: 20,
              cursor: 'grab',
            }}
            whileDrag={{
              scale: 1.14,
              rotate: s.rotate * -1.4,
              cursor: 'grabbing',
              zIndex: 30,
            }}
            className={`select-none rounded-full border px-4 py-2 text-sm font-semibold shadow-sm ${s.bg} ${s.border} ${s.color}`}
          >
            {s.text}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
