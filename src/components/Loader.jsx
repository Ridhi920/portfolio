import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Ramp progress: fast early, slow near end, then jump to 100
    const steps = [
      { target: 30, duration: 300 },
      { target: 60, duration: 400 },
      { target: 85, duration: 500 },
      { target: 100, duration: 300 },
    ]

    let current = 0
    let timeouts = []

    const runStep = (index, from) => {
      if (index >= steps.length) return
      const { target, duration } = steps[index]
      const startTime = performance.now()

      const tick = (now) => {
        const elapsed = now - startTime
        const t = Math.min(elapsed / duration, 1)
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
        const value = from + (target - from) * eased
        setProgress(Math.round(value))

        if (t < 1) {
          requestAnimationFrame(tick)
        } else {
          setProgress(target)
          if (index < steps.length - 1) {
            const id = setTimeout(() => runStep(index + 1, target), 80)
            timeouts.push(id)
          } else {
            // Finished — wait a beat then exit
            const id = setTimeout(() => {
              setVisible(false)
              setTimeout(onDone, 600)
            }, 350)
            timeouts.push(id)
          }
        }
      }

      requestAnimationFrame(tick)
    }

    const id = setTimeout(() => runStep(0, 0), 150)
    timeouts.push(id)

    return () => timeouts.forEach(clearTimeout)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#08080f] flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Grid pattern — matches body */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-10">
            {/* Initials mark */}
            <div className="relative">
              <motion.div
                className="w-20 h-20 rounded-2xl border border-indigo-500/20 flex items-center justify-center relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Sweep shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent -skew-x-12"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
                />
                <span className="font-display font-bold text-2xl gradient-text relative z-10">RS</span>
              </motion.div>

              {/* Orbiting dot */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-indigo-500"
                style={{ top: -4, left: '50%', marginLeft: -4 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                // Orbit around centre
                transformOrigin="4px 44px"
              />
            </div>

            {/* Name + role */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              <p className="font-display font-semibold text-white text-lg tracking-tight">Ridhi Soni</p>
              <p className="font-mono text-xs text-slate-600 mt-1 tracking-widest uppercase">
                Software Development Engineer
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="w-48"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-slate-700">Loading</span>
                <span className="font-mono text-[10px] text-indigo-400/70">{progress}%</span>
              </div>
              <div className="h-px w-full bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: 'linear' }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
