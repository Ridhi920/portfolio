import { motion } from 'framer-motion'

/**
 * A decorative 3D cartoon sticker that pops in on scroll and gently floats.
 *
 * Position it with Tailwind classes via `className` (e.g. "top-10 right-8").
 * The outer wrapper owns the continuous float (CSS translateY) while the inner
 * <motion.img> owns the entrance pop + tilt — kept on separate elements so the
 * float and the rotate never fight over `transform`.
 */
export default function FloatingSticker({
  src,
  size = 56,
  rotate = 0,
  opacity = 1,
  floatDuration = 6,
  floatDelay = 0,
  entranceDelay = 0.15,
  className = '',
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute select-none ${className}`}
      style={{ animation: `float ${floatDuration}s ease-in-out ${floatDelay}s infinite` }}
    >
      <motion.img
        src={src}
        alt=""
        style={{ width: size, height: size, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.4))' }}
        initial={{ opacity: 0, scale: 0.55, rotate: rotate - 14 }}
        whileInView={{ opacity, scale: 1, rotate }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ type: 'spring', stiffness: 180, damping: 13, delay: entranceDelay }}
      />
    </div>
  )
}
