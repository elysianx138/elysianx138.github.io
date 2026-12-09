import React, { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
  maxTilt?: number
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(232, 93, 74, 0.14)',
  maxTilt = 6,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)

  const rotateX = useSpring(useMotionValue(0), { stiffness: 260, damping: 24 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 260, damping: 24 })

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}% ${spotY}%, ${glowColor}, transparent 70%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mouseX.set(x)
    mouseY.set(y)
    spotX.set(x * 100)
    spotY.set(y * 100)
    rotateX.set((0.5 - y) * maxTilt * 2)
    rotateY.set((x - 0.5) * maxTilt * 2)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    spotX.set(50)
    spotY.set(50)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-colors duration-300 ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
