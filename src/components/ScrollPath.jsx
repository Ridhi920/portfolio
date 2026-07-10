import { useRef, useEffect, useState } from 'react'
import { useScroll } from 'framer-motion'

export default function ScrollPath() {
  const mainRef = useRef(null)
  const glowRef = useRef(null)
  const [docHeight, setDocHeight] = useState(0)
  const { scrollYProgress } = useScroll()

  /* ── Measure document height ─────────────────────────────────── */
  useEffect(() => {
    const measure = () => setDocHeight(document.documentElement.scrollHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  /* ── Wire stroke-dashoffset to scroll ────────────────────────── */
  useEffect(() => {
    if (!mainRef.current || !docHeight) return
    const len = mainRef.current.getTotalLength()

    // initialise both paths to fully hidden
    for (const r of [mainRef, glowRef]) {
      if (r.current) {
        r.current.style.strokeDasharray = len
        r.current.style.strokeDashoffset = len
      }
    }

    return scrollYProgress.on('change', (v) => {
      // run the reveal a touch ahead so the line leads the eye
      const offset = len * (1 - Math.min(v * 1.08, 1))
      if (mainRef.current) mainRef.current.style.strokeDashoffset = offset
      if (glowRef.current) glowRef.current.style.strokeDashoffset = offset
    })
  }, [scrollYProgress, docHeight])

  if (!docHeight) return null

  const W = 1200
  const H = docHeight

  /* ── Winding path that snakes through all sections ───────────── */
  // x-coords kept within 18 %–82 % of width so the line stays inside content
  const cx = W * 0.50 // centre
  const d = [
    `M ${cx} 0`,

    // hero → about  (lean right)
    `C ${W * 0.38} ${H * 0.05}, ${W * 0.75} ${H * 0.11}, ${W * 0.62} ${H * 0.17}`,

    // about → experience  (lean left)
    `S ${W * 0.22} ${H * 0.25}, ${W * 0.40} ${H * 0.31}`,

    // experience → skills  (lean right)
    `S ${W * 0.80} ${H * 0.39}, ${W * 0.55} ${H * 0.46}`,

    // skills → projects  (lean left)
    `S ${W * 0.24} ${H * 0.53}, ${W * 0.44} ${H * 0.60}`,

    // projects → contact  (lean right)
    `S ${W * 0.78} ${H * 0.68}, ${W * 0.52} ${H * 0.75}`,

    // final approach  (settle to centre)
    `S ${W * 0.30} ${H * 0.84}, ${W * 0.48} ${H * 0.91}`,
    `S ${W * 0.62} ${H * 0.97}, ${cx} ${H}`,
  ].join(' ')

  return (
    <svg
      className="absolute top-0 left-0 w-full pointer-events-none"
      style={{ height: docHeight, zIndex: 1 }}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {/* Vertical gradient: indigo → violet → soft indigo */}
        <linearGradient id="spGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#818cf8" stopOpacity="0.95" />
          <stop offset="35%"  stopColor="#6366f1" stopOpacity="0.75" />
          <stop offset="70%"  stopColor="#a78bfa" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.35" />
        </linearGradient>

        {/* Soft bloom filter for the glow layer */}
        <filter id="spGlow" x="-50%" y="-1%" width="200%" height="102%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow / bloom layer (wider, soft) */}
      <path
        ref={glowRef}
        d={d}
        fill="none"
        stroke="#6366f1"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.18"
        filter="url(#spGlow)"
      />

      {/* Main crisp line */}
      <path
        ref={mainRef}
        d={d}
        fill="none"
        stroke="url(#spGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
