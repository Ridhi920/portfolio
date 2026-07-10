import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import FloatingSticker from './FloatingSticker'
import gradSticker from '../assets/stickers/grad.png'
import bulbSticker from '../assets/stickers/bulb.png'

const stats = [
  { value: '50%',   label: 'API response time reduced',      sub: 'Redis caching @ Nannie AI' },
  { value: '99.9%', label: 'Production uptime maintained',   sub: '100% SLA compliance' },
  { value: '75%',   label: 'Export pipeline speedup',        sub: '2 TB → 12 TB/day' },
  { value: '90%',   label: 'Manual transcription eliminated', sub: 'Google Speech-to-Text' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 relative z-10" ref={ref}>
      {/* Ambient glow — cyan */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 w-[400px] h-[300px] rounded-full bg-cyan-600/5 blur-[120px]" />

      {/* Decorative stickers */}
      <FloatingSticker src={gradSticker} size={62} rotate={-10} className="top-16 right-[8%] hidden md:block" floatDuration={7} />
      <FloatingSticker src={bulbSticker} size={46} rotate={12} opacity={0.9} className="bottom-24 left-[5%] hidden lg:block" floatDuration={5.5} floatDelay={1} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-[10px] text-cyan-400/60 tracking-[0.3em] uppercase">01 / About</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-6 leading-snug gradient-text-cyan">
              Building systems that scale,<br />
              ship fast, and stay reliable.
            </h2>

            <div className="space-y-4 text-slate-400 text-base leading-relaxed">
              <p>
                I'm a Software Development Engineer with 3+ years of experience across AI/ML integration,
                distributed backend systems, and full-stack development. I focus on shipping features that
                have measurable impact — not just clean code, but code that moves the needle.
              </p>
              <p>
                Currently at <span className="text-slate-200 font-medium">Nannie AI</span> where I've worked on
                Vertex AI Veo video generation, Redis-cached microservices, and React Query-powered frontends.
                Previously ensured 99.9% uptime across warehouse robotics systems at{' '}
                <span className="text-slate-200 font-medium">Grey Orange India</span>.
              </p>
              <p>
                B.Tech in Computer Science from{' '}
                <span className="text-slate-200 font-medium">Lovely Professional University</span> (2020–2024),
                with a strong foundation in system design, distributed systems, and algorithms.
              </p>
            </div>

            <div className="mt-8 flex gap-3 flex-wrap">
              <a href="mailto:ridhisoni920@gmail.com"
                className="px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-cyan-500/20">
                Get in Touch
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 hover:border-cyan-500/30 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Stats column */}
          <div className="space-y-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="glass rounded-xl p-5 flex items-center gap-5 hover:border-cyan-500/20 transition-all duration-300"
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ x: -2 }}
              >
                <div className="flex-shrink-0 w-16">
                  <p className="font-display font-bold text-2xl gradient-text-cyan">{s.value}</p>
                </div>
                <div>
                  <p className="text-slate-300 text-sm font-medium">{s.label}</p>
                  <p className="text-slate-600 text-xs mt-0.5 font-mono">{s.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
