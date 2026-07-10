/**
 * Hand-drawn section connectors — inspired by editorial/illustration portfolios.
 *
 * Every connector shares ONE design language so they read as a set, not random:
 *   · a loose, hand-drawn squiggly path with a vibrant on-brand gradient stroke
 *   · a thin open chevron arrowhead that draws the eye into the next section
 *   · a handwritten marker-font label that HUGS the start of the arrow
 *   · a single small "sticker" tucked right against the curve for personality
 *
 * Label + sticker are rendered INSIDE the SVG, in the same coordinate space as
 * the path, so the text, arrow and sticker stay one tight cluster at every
 * screen size — never drifting apart into "random" floating pieces.
 *
 * Only the path shape, gradient hue, label copy and sticker glyph change.
 */

import { motion } from 'framer-motion'
import waveSticker from '../assets/stickers/wave.png'
import rocketSticker from '../assets/stickers/rocket.png'
import laptopSticker from '../assets/stickers/laptop.png'
import packageSticker from '../assets/stickers/package.png'
import heartSticker from '../assets/stickers/heart.png'

/* On-brand gradient stops (indigo → violet → fuchsia family) so colors stay cohesive */
const GRADIENTS = {
  indigo:  ['#818cf8', '#6366f1'],
  violet:  ['#a78bfa', '#7c3aed'],
  sky:     ['#7dd3fc', '#6366f1'],
  fuchsia: ['#c084fc', '#a855f7'],
  rose:    ['#e879f9', '#a78bfa'],
}

/**
 * One connector. Everything is positioned in the 1200×{height} viewBox so the
 * label, arrow and sticker move together as a single composed cluster.
 *
 *  · `d`        – the squiggly path
 *  · `label`    – { text, x, y, anchor } positioned right at the arrow's start
 *  · `sticker`  – { glyph, x, y, rotate } tucked against the curve
 */
function Connector({ id, height, d, gradient, dash = false, label, sticker }) {
  const [c0, c1] = GRADIENTS[gradient]
  const s = sticker

  return (
    <div className="relative w-full pointer-events-none" style={{ height }} aria-hidden>
      <svg viewBox={`0 0 1200 ${height}`} preserveAspectRatio="xMidYMid meet" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%"   stopColor={c0} stopOpacity="0.95" />
            <stop offset="100%" stopColor={c1} stopOpacity="0.7" />
          </linearGradient>
          {/* Thin open chevron arrowhead */}
          <marker id={`${id}-a`} markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M1 1 L6 4.5 L1 8" fill="none" stroke={c1} strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
          </marker>
          <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* The hand-drawn squiggle */}
        <motion.path
          d={d}
          fill="none"
          stroke={`url(#${id}-g)`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={dash ? '7 8' : undefined}
          markerEnd={`url(#${id}-a)`}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Handwritten label — hugs the start of the arrow */}
        <motion.text
          x={label.x}
          y={label.y}
          textAnchor={label.anchor || 'end'}
          fontFamily="'Caveat', cursive"
          fontSize="30"
          fontWeight="600"
          fill={c0}
          initial={{ opacity: 0, y: label.y + 6 }}
          whileInView={{ opacity: 1, y: label.y }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          {label.text}
        </motion.text>

        {/* Sticker — a 3D cartoon emoji tucked right against the curve */}
        <motion.g
          transform={`rotate(${s.rotate || 0} ${s.x} ${s.y})`}
          filter={`url(#${id}-glow)`}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.75, type: 'spring', stiffness: 220, damping: 14 }}
          style={{ transformOrigin: `${s.x}px ${s.y}px` }}
        >
          <image
            href={s.img}
            x={s.x - s.size / 2}
            y={s.y - s.size / 2}
            width={s.size}
            height={s.size}
          />
        </motion.g>
      </svg>
    </div>
  )
}

/* ── Hero → About ───────────────────────────────────────────────── */
export function WavyDown() {
  return (
    <Connector
      id="wd" height={178} gradient="indigo"
      d="M 600 22 C 520 58, 700 86, 610 124 S 520 158, 585 170"
      label={{ text: 'first, a little about me ↓', x: 566, y: 44, anchor: 'end' }}
      sticker={{ img: waveSticker, size: 50, x: 692, y: 92, rotate: -8 }}
    />
  )
}

/* ── About → Experience ─────────────────────────────────────────── */
export function CurveLeft() {
  return (
    <Connector
      id="cl" height={166} gradient="violet"
      d="M 600 20 C 690 54, 510 80, 600 116 S 690 150, 612 160"
      label={{ text: 'where I made an impact', x: 648, y: 42, anchor: 'start' }}
      sticker={{ img: rocketSticker, size: 50, x: 510, y: 96, rotate: 10 }}
    />
  )
}

/* ── Experience → Skills ────────────────────────────────────────── */
export function DashedRight() {
  return (
    <Connector
      id="dr" height={160} gradient="sky" dash
      d="M 600 18 C 510 52, 690 78, 600 114 S 520 146, 588 154"
      label={{ text: 'the toolkit I build with', x: 566, y: 40, anchor: 'end' }}
      sticker={{ img: laptopSticker, size: 50, x: 692, y: 90, rotate: -7 }}
    />
  )
}

/* ── Skills → Projects ──────────────────────────────────────────── */
export function CurveRight() {
  return (
    <Connector
      id="cr" height={160} gradient="fuchsia"
      d="M 600 20 C 700 54, 520 80, 605 116 S 700 148, 615 156"
      label={{ text: 'now, things I’ve shipped ↓', x: 650, y: 42, anchor: 'start' }}
      sticker={{ img: packageSticker, size: 50, x: 512, y: 96, rotate: 8 }}
    />
  )
}

/* ── Projects → Contact ─────────────────────────────────────────── */
export function DashedDown() {
  return (
    <Connector
      id="dd" height={150} gradient="rose" dash
      d="M 600 16 C 515 50, 690 74, 600 110 S 520 138, 592 146"
      label={{ text: 'let’s build something →', x: 566, y: 38, anchor: 'end' }}
      sticker={{ img: heartSticker, size: 48, x: 692, y: 86, rotate: -8 }}
    />
  )
}
