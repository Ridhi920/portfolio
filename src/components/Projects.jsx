import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import FloatingSticker from './FloatingSticker'
import bullseyeSticker from '../assets/stickers/target.png'
import starSticker from '../assets/stickers/star.png'

const projects = [
  {
    title: 'Career Pilot',
    subtitle: 'AI-Powered Career Copilot',
    date: 'Jan 2026',
    live: true,
    description:
      'An end-to-end AI career platform that scores resumes against job descriptions for ATS compatibility, aggregates 1,000+ job postings from LinkedIn and Naukri with profile-based ranking, generates mock interview questions, and creates personalised learning roadmaps from a candidate\'s skill gaps.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Groq (Llama 3)', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    impact: [
      { value: '85%', label: 'Reduction in manual resume review work' },
      { value: '25%', label: 'Improvement in job-match accuracy' },
      { value: '35%', label: 'Reduction in user application drop-off' },
    ],
    links: { github: 'https://github.com/Ridhi920', live: '#' },
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 relative z-10" ref={ref}>
      {/* Ambient glow — emerald */}
      <div className="pointer-events-none absolute top-1/3 right-1/3 w-[400px] h-[300px] rounded-full bg-emerald-700/5 blur-[120px]" />

      {/* Decorative stickers */}
      <FloatingSticker src={bullseyeSticker} size={56} rotate={-8} className="top-16 left-[6%] hidden md:block" floatDuration={7.5} />
      <FloatingSticker src={starSticker} size={46} rotate={13} opacity={0.9} className="bottom-24 right-[6%] hidden lg:block" floatDuration={5.5} floatDelay={1} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-[10px] text-emerald-400/60 tracking-[0.3em] uppercase">04 / Projects</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </motion.div>

        <motion.h2
          className="font-display font-bold text-3xl lg:text-4xl mb-10 gradient-text-emerald"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Featured Work
        </motion.h2>

        <div className="space-y-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="glass rounded-2xl overflow-hidden hover:border-emerald-500/20 transition-all duration-300">
                {/* Top accent line — emerald gradient */}
                <div className="h-px bg-gradient-to-r from-emerald-600 via-emerald-400 to-transparent" />

                <div className="p-7 lg:p-8 grid lg:grid-cols-[1fr_280px] gap-8">
                  {/* Left */}
                  <div className="flex flex-col gap-5">
                    {/* Title row */}
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display font-bold text-2xl text-white">{p.title}</h3>
                          {p.live && (
                            <span className="flex items-center gap-1.5 font-mono text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Live
                            </span>
                          )}
                        </div>
                        <p className="text-emerald-400 font-medium text-sm">{p.subtitle}</p>
                      </div>
                      <span className="font-mono text-xs text-slate-600">{p.date}</span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>

                    {/* Tech stack */}
                    <div>
                      <p className="font-mono text-[9px] text-slate-700 tracking-[0.2em] uppercase mb-2">Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech.map((t) => (
                          <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md border border-white/[0.06] text-slate-500 hover:border-emerald-500/20 hover:text-emerald-300 transition-colors duration-200">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 mt-auto">
                      <a href={p.links.github} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-white transition-colors duration-200">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        View Source
                      </a>
                      {p.live && (
                        <a href={p.links.live} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors duration-200">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Impact */}
                  <div className="flex flex-col gap-3">
                    <p className="font-mono text-[9px] text-slate-700 tracking-[0.2em] uppercase">Impact</p>
                    {p.impact.map((s) => (
                      <div key={s.label}
                        className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-4 flex items-center gap-4 hover:border-emerald-500/15 transition-colors duration-200">
                        <p className="font-display font-bold text-2xl gradient-text-emerald flex-shrink-0">{s.value}</p>
                        <p className="text-slate-500 text-xs leading-snug">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* More */}
          <motion.div
            className="glass rounded-2xl p-8 text-center border-dashed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-slate-600 text-sm">
              More projects on{' '}
              <a href="https://github.com/Ridhi920" target="_blank" rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 transition-colors duration-200">
                github.com/Ridhi920
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
