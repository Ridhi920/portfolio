import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import FloatingSticker from './FloatingSticker'
import brainSticker from '../assets/stickers/brain.png'
import toolsSticker from '../assets/stickers/tools.png'

const categories = [
  {
    num: '01',
    name: 'Languages',
    symbol: '</>',
    context: 'Core languages used daily across backend services, scripts, and system-level work.',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL'],
  },
  {
    num: '02',
    name: 'AI / ML',
    symbol: '◆',
    context: 'AI integrations shipped to production — LLM pipelines, video generation, speech processing.',
    skills: ['LLM Integration', 'Generative AI', 'Google Gemini', 'Vertex AI (Veo)', 'Groq / Llama 3', 'Google Speech-to-Text'],
  },
  {
    num: '03',
    name: 'Backend',
    symbol: '∞',
    context: 'Service-layer technologies powering high-throughput distributed systems.',
    skills: ['FastAPI', 'Flask', 'gRPC', 'REST APIs', 'Microservices', 'Kafka', 'Celery', 'Async I/O'],
  },
  {
    num: '04',
    name: 'Cloud & DevOps',
    symbol: '◎',
    context: 'Infrastructure used to deploy, monitor, and scale services in production.',
    skills: ['AWS Lambda', 'AWS EC2', 'AWS S3', 'GCP', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'],
  },
  {
    num: '05',
    name: 'Frontend',
    symbol: '◇',
    context: 'Frontend stack used to rebuild UIs that cut page load times by 45%.',
    skills: ['React.js', 'Next.js', 'React Query', 'Tailwind CSS'],
  },
  {
    num: '06',
    name: 'Databases',
    symbol: '◈',
    context: 'Data stores — from relational to in-memory caching layers used in production.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma ORM'],
  },
]

const concepts = [
  'Data Structures & Algorithms', 'System Design', 'Distributed Systems',
  'OOP', 'DBMS', 'Operating Systems', 'Computer Networks',
]

export default function Skills() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const cat = categories[active]

  return (
    <section id="skills" className="py-28 relative z-10" ref={ref}>
      {/* Ambient glow — purple */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-purple-700/5 blur-[120px]" />

      {/* Decorative stickers */}
      <FloatingSticker src={brainSticker} size={58} rotate={-9} className="top-16 right-[7%] hidden md:block" floatDuration={7} />
      <FloatingSticker src={toolsSticker} size={50} rotate={11} opacity={0.9} className="bottom-20 left-[6%] hidden lg:block" floatDuration={6} floatDelay={1.2} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-[10px] text-purple-400/60 tracking-[0.3em] uppercase">03 / Skills</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </motion.div>

        <motion.h2
          className="font-display font-bold text-3xl lg:text-4xl mb-10 gradient-text-purple"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Technical Expertise
        </motion.h2>

        {/* ── Explorer layout ───────────────────────────────────── */}
        <motion.div
          className="glass rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid lg:grid-cols-[220px_1fr]">

            {/* ── Left: category list ────────────────────────── */}
            <div className="border-b lg:border-b-0 lg:border-r border-white/[0.06] p-2">
              {categories.map((c, i) => {
                const isActive = active === i
                return (
                  <button
                    key={c.num}
                    onClick={() => setActive(i)}
                    className="relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors duration-200 group"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="cat-bg"
                        className="absolute inset-0 bg-purple-600/15 rounded-xl border border-purple-500/20"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span className={`relative font-mono text-[10px] w-5 flex-shrink-0 transition-colors duration-200 ${
                      isActive ? 'text-purple-400' : 'text-slate-700 group-hover:text-slate-500'
                    }`}>
                      {c.num}
                    </span>
                    <span className={`relative font-mono text-[10px] flex-shrink-0 transition-colors duration-200 ${
                      isActive ? 'text-purple-400' : 'text-slate-600 group-hover:text-slate-400'
                    }`}>
                      {c.symbol}
                    </span>
                    <span className={`relative text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                    }`}>
                      {c.name}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* ── Right: skill display ────────────────────────── */}
            <div className="p-8 min-h-[320px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-8"
                >
                  {/* Category heading */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-[10px] text-purple-400/50 tracking-[0.25em]">{cat.num}</span>
                      <h3 className="font-display font-bold text-2xl text-white">{cat.name}</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-lg">{cat.context}</p>
                  </div>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 12, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: i * 0.06,
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -3, scale: 1.04 }}
                        className="px-4 py-2 rounded-xl border border-purple-500/20 bg-purple-500/5 text-sm font-mono text-purple-200/80 hover:border-purple-400/40 hover:text-purple-100 hover:bg-purple-500/10 transition-colors duration-200"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dot indicator footer */}
              <div className="flex items-center gap-3 pt-6 border-t border-white/[0.05] mt-4">
                <div className="flex gap-1">
                  {categories.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        active === i ? 'w-6 bg-purple-500' : 'w-1.5 bg-white/10 hover:bg-white/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-slate-700">
                  {cat.skills.length} technologies · {active + 1}/{categories.length}
                </span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* ── Core concepts strip ───────────────────────────────── */}
        <motion.div
          className="mt-4 glass rounded-xl px-5 py-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[9px] text-slate-700 tracking-[0.25em] uppercase mr-2">Core concepts</span>
            {concepts.map((c) => (
              <span
                key={c}
                className="font-mono text-xs px-3 py-1 rounded-lg border border-white/[0.05] text-slate-600 hover:text-purple-300 hover:border-purple-500/20 transition-all duration-200"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
