import { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import heroPortrait from '../assets/ridhi.png'

/* ── Subtle 3D background element ──────────────────────────────── */
function FloatingMesh({ mouse }) {
  const meshRef = useRef()
  const ring1 = useRef()
  const ring2 = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.004
      meshRef.current.rotation.x += (mouse.current.y * 0.0003 - meshRef.current.rotation.x) * 0.03
      meshRef.current.rotation.y += (mouse.current.x * 0.0003 - meshRef.current.rotation.y) * 0.03
    }
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3
      ring1.current.rotation.y = t * 0.2
    }
    if (ring2.current) {
      ring2.current.rotation.x = -t * 0.2
      ring2.current.rotation.z = t * 0.25
    }
  })

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={2.5} color="#6366f1" />
      <pointLight position={[-4, -3, 3]} intensity={1.5} color="#818cf8" />

      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={1}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[2, 4]} />
          <MeshDistortMaterial
            color="#3730a3"
            distort={0.25}
            speed={1.2}
            roughness={0.05}
            metalness={1}
            emissive="#1e1b4b"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      <mesh ref={ring1}>
        <torusGeometry args={[3.0, 0.012, 16, 120]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[3.6, 0.008, 16, 120]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.15} />
      </mesh>
    </>
  )
}

const roles = [
  'Software Development Engineer',
  'AI / ML Practitioner',
  'Backend Systems Architect',
  'Full Stack Engineer',
]

export default function Hero() {
  const mouse = useRef({ x: 0, y: 0 })
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const onMove = (e) => { mouse.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((p) => (p + 1) % roles.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/6 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-indigo-800/5 blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center pt-28 pb-16">

        {/* ── Left: Content ──────────────────────────────────── */}
        <div>
          {/* Availability badge */}
          <motion.div
            className="inline-flex items-center gap-2 border border-indigo-500/20 bg-indigo-500/5 rounded-full px-4 py-1.5 mb-8"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span className="font-mono text-xs text-indigo-400 tracking-wide">Open to opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="font-display font-bold text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight mb-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Ridhi Soni
          </motion.h1>

          {/* Animated role */}
          <div className="h-7 overflow-hidden mb-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIdx}
                className="text-lg text-indigo-400 font-medium"
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {roles[roleIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Description */}
          <motion.p
            className="text-slate-400 text-base leading-relaxed max-w-lg mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            3+ years building high-performance backend systems and AI-powered products.
            Currently at <span className="text-slate-200 font-medium">Nannie AI</span> (Remote, London),
            shipping features that move metrics — 50% faster APIs, 12 TB/day export throughput, 99.9% uptime.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3 mb-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <a href="#projects"
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-indigo-500/20">
              View Projects
            </a>
            <a href="#experience"
              className="px-6 py-2.5 rounded-lg border border-white/10 hover:border-indigo-500/30 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px">
              Experience
            </a>
            <a href="mailto:ridhisoni920@gmail.com"
              className="px-6 py-2.5 rounded-lg border border-white/10 hover:border-indigo-500/30 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px">
              Contact Me
            </a>
          </motion.div>

          {/* Quick info row */}
          <motion.div
            className="flex flex-wrap gap-6 border-t border-white/[0.06] pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
          >
            {[
              { icon: '◎', text: 'Remote · London, UK' },
              { icon: '◈', text: 'github.com/Ridhi920', href: 'https://github.com/Ridhi920' },
              { icon: '◆', text: 'linkedin/ridhisoni920', href: 'https://linkedin.com/in/ridhisoni920' },
            ].map((item) => (
              item.href ? (
                <a key={item.text} href={item.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors duration-200 group">
                  <span className="text-indigo-500/60 font-mono text-xs group-hover:text-indigo-400 transition-colors duration-200">{item.icon}</span>
                  <span className="font-mono text-xs">{item.text}</span>
                </a>
              ) : (
                <span key={item.text} className="flex items-center gap-2 text-slate-500">
                  <span className="text-indigo-500/60 font-mono text-xs">{item.icon}</span>
                  <span className="font-mono text-xs">{item.text}</span>
                </span>
              )
            ))}
          </motion.div>
        </div>

        {/* ── Right: Hero Portrait ───────────────────────────── */}
        <motion.div
          className="relative h-[380px] lg:h-[460px] flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <img
              src={heroPortrait}
              alt="Ridhi Soni - Designer & Developer"
              className="w-[120%] h-[120%] object-contain drop-shadow-2xl"
            />

            {/* Floating stat chips */}
            {[
              { text: '3+ yrs experience', pos: 'top-8 right-4', delay: '0s' },
              { text: 'AI / ML Engineer', pos: 'bottom-16 left-2', delay: '1s' },
              { text: 'Open to work', pos: 'top-1/3 -left-2', delay: '2s' },
            ].map((b) => (
              <div key={b.text}
                className={`absolute ${b.pos} glass text-xs font-mono px-3 py-1.5 rounded-full text-slate-400 animate-float`}
                style={{ animationDelay: b.delay, animation: `float 6s ease-in-out ${b.delay} infinite` }}>
                {b.text}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="font-mono text-[10px] text-slate-700 tracking-[0.25em] uppercase">scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-indigo-500/40 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
