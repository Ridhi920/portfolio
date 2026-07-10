import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    setIsMobile(window.matchMedia('(hover: none)').matches)

    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e) => {
      const el = e.target
      setHovered(
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.closest('a') ||
        el.closest('button')
      )
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  if (isMobile) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full bg-violet-400"
        style={{ translateX: '-50%', translateY: '-50%' }}
        animate={{ x: pos.x, y: pos.y, scale: hovered ? 0 : 1 }}
        transition={{ type: 'spring', damping: 60, stiffness: 600, mass: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-violet-400/40"
        style={{ translateX: '-50%', translateY: '-50%' }}
        animate={{
          x: pos.x,
          y: pos.y,
          width: hovered ? 48 : 28,
          height: hovered ? 48 : 28,
          borderColor: hovered ? 'rgba(139,92,246,0.7)' : 'rgba(139,92,246,0.4)',
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 180, mass: 0.4 }}
      />
    </>
  )
}
