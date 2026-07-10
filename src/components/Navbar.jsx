import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { id: 'about',      label: 'About',      num: '01' },
  { id: 'experience', label: 'Experience', num: '02' },
  { id: 'skills',     label: 'Skills',     num: '03' },
  { id: 'projects',   label: 'Projects',   num: '04' },
  { id: 'contact',    label: 'Contact',    num: '05' },
]

export default function Navbar() {
  const [expanded, setExpanded]       = useState(true)
  const [scrolled, setScrolled]       = useState(false)
  const [active, setActive]           = useState('home')
  const [hovered, setHovered]         = useState(false)
  const manualRef                     = useRef(false)
  const hoverTimerRef                 = useRef(null)

  // Derived: show expanded layout when expanded OR hovered-while-scrolled
  const showExpanded = expanded || (scrolled && hovered)

  /* ── Auto-collapse on scroll ─────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 80
      setScrolled(past)
      if (!manualRef.current) setExpanded(!past)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Active section via IntersectionObserver ─────────────────── */
  useEffect(() => {
    const observers = []
    const allSections = [{ id: 'home' }, ...NAV]

    allSections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggle = () => {
    manualRef.current = true
    setExpanded(v => !v)
    setTimeout(() => { manualRef.current = false }, 4000)
  }

  const onMouseEnter = () => {
    clearTimeout(hoverTimerRef.current)
    setHovered(true)
  }

  const onMouseLeave = () => {
    // small delay so quick mouse-outs don't flicker
    hoverTimerRef.current = setTimeout(() => setHovered(false), 120)
  }

  const activeItem = NAV.find(n => n.id === active)

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ${
        scrolled ? 'pt-3' : 'pt-5'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        layout
        className="glass rounded-full overflow-hidden"
        style={{ boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.4)' : 'none' }}
        transition={{ layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <AnimatePresence mode="wait" initial={false}>

          {/* ── EXPANDED STATE ──────────────────────────────────── */}
          {showExpanded ? (
            <motion.div
              key="expanded"
              className="flex items-center gap-1 px-4 py-2.5"
              initial={{ opacity: 0, width: 180 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Logo */}
              <button onClick={(e) => scrollTo(e, 'home')}
                className="font-display font-semibold text-sm text-white mr-3 flex-shrink-0 hover:text-indigo-400 transition-colors duration-200">
                Ridhi Soni
              </button>

              {/* Divider */}
              <span className="w-px h-4 bg-white/10 mr-3 flex-shrink-0" />

              {/* Nav links */}
              <nav className="flex items-center gap-0.5">
                {NAV.map(({ id, label }) => {
                  const isActive = active === id
                  return (
                    <button
                      key={id}
                      onClick={(e) => scrollTo(e, id)}
                      className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-500 hover:text-slate-200'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 bg-indigo-600/80 rounded-full"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  )
                })}
              </nav>

              {/* Divider */}
              <span className="w-px h-4 bg-white/10 mx-3 flex-shrink-0" />

              {/* Hire Me */}
              <a href="mailto:ridhisoni920@gmail.com"
                className="text-xs font-medium px-4 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 flex-shrink-0">
                Hire Me
              </a>

              {/* Collapse button */}
              <button
                onClick={toggle}
                className="ml-2 w-7 h-7 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all duration-200 flex-shrink-0"
                aria-label="Collapse navigation"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </motion.div>

          ) : (

            /* ── COLLAPSED STATE (not hovered) ───────────────── */
            <motion.div
              key="collapsed"
              className="flex items-center gap-3 px-5 py-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Logo */}
              <button onClick={(e) => scrollTo(e, 'home')}
                className="font-display font-semibold text-sm text-white hover:text-indigo-400 transition-colors duration-200 flex-shrink-0">
                Ridhi Soni
              </button>

              {/* Current section indicator */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  className="flex items-center gap-1.5 text-xs font-mono text-slate-500"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-white/20">·</span>
                  <span className="text-indigo-400">
                    {activeItem ? activeItem.num : '00'}
                  </span>
                  <span className="text-slate-500">
                    {activeItem ? activeItem.label : 'Home'}
                  </span>
                </motion.span>
              </AnimatePresence>

              {/* Expand button */}
              <button
                onClick={toggle}
                className="w-7 h-7 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/8 transition-all duration-200 flex-shrink-0"
                aria-label="Expand navigation"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </motion.header>
  )
}
