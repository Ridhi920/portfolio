import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import FloatingSticker from './FloatingSticker'
import trophySticker from '../assets/stickers/trophy.png'
import gearSticker from '../assets/stickers/gear.png'

const jobs = [
  {
    company: 'Nannie AI',
    role: 'Software Development Engineer',
    period: 'Nov 2025 – Present',
    location: 'Remote · London, UK',
    current: true,
    accent: '#34d399', // emerald
    highlights: [
      'Led Vertex AI Veo adoption for image-to-video generation, shipping a feature that closed 3 high-priority requests.',
      'Cut API response time 50% with a Redis caching layer; rebuilt the frontend in React Query for 45% faster loads.',
      'Parallelised the export pipeline — 75% faster, scaling daily throughput from 2 TB to 12 TB.',
    ],
    tags: ['Python', 'FastAPI', 'Redis', 'Vertex AI'],
  },
  {
    company: 'Grey Orange',
    role: 'Software Support Engineer',
    period: 'Aug 2024 – Nov 2025',
    location: 'Gurugram, India',
    current: false,
    accent: '#a78bfa', // violet
    highlights: [
      'Maintained 99.9% production uptime and 100% SLA compliance across all warehouse robotics sites.',
      'Diagnosed and resolved 100+ critical software defects in robotics systems under tight deadlines.',
      'Owned end-to-end deployments — map configuration plus root-cause analyses to prevent recurrence.',
    ],
    tags: ['Robotics', 'SLA Ops', 'Deployments'],
  },
  {
    company: 'Strideone',
    role: 'SDE Intern',
    period: 'Aug 2023 – Feb 2024',
    location: 'Gurugram, India',
    current: false,
    accent: '#38bdf8', // sky
    highlights: [
      'Built a configurable workflow builder with React Flow for visual process design, halving feature dev effort.',
      'Automated GST-number verification in a React.js tool, reducing report generation time by 40%.',
    ],
    tags: ['React.js', 'Next.js', 'React Flow'],
  },
  {
    company: 'Lovely Professional University',
    role: 'B.Tech, Computer Science',
    period: '2020 – 2024',
    location: 'Jalandhar, Punjab',
    current: false,
    isEducation: true,
    accent: '#fbbf24', // amber
    highlights: [
      'Graduated with an 8.4 CGPA in Computer Science.',
      'Built fundamentals in OOP, DSA, DBMS, computer networking and operating systems.',
      'Fell in love with backend systems, APIs and performance work.',
    ],
    tags: ['CS Fundamentals', 'OOP', 'DSA', 'Databases'],
  },
]

function TimelineItem({ job, index, isLast }) {
  return (
    <div className="relative pl-12 sm:pl-16 pb-8 last:pb-0">
      {/* Connecting spine segment (sits behind the node) */}
      {!isLast && (
        <span
          className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-px bg-white/[0.08]"
          aria-hidden
        />
      )}

      {/* Node on the spine */}
      <motion.span
        className="absolute left-[3px] sm:left-[7px] top-6 w-[18px] h-[18px] rounded-full border-2 z-10 flex items-center justify-center"
        style={{ borderColor: job.accent, background: 'rgba(8,8,15,0.9)' }}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: index * 0.08 }}
        aria-hidden
      >
        <span
          className={`w-[7px] h-[7px] rounded-full ${job.current ? 'animate-pulse' : ''}`}
          style={{ background: job.accent }}
        />
      </motion.span>

      {/* Card */}
      <motion.div
        className="glass rounded-2xl overflow-hidden transition-colors duration-300"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top accent line */}
        <div
          className="h-px"
          style={{ background: `linear-gradient(to right, ${job.accent}, transparent)` }}
        />

        <div className="p-6 sm:p-7">
          {/* Header row */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <span
                className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border"
                style={{ color: job.accent, borderColor: `${job.accent}33`, background: `${job.accent}14` }}
              >
                {job.period}
              </span>
              {job.current && (
                <span
                  className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded-full"
                  style={{ color: job.accent, background: `${job.accent}14` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: job.accent }} />
                  Current
                </span>
              )}
              {job.isEducation && (
                <span
                  className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded-full"
                  style={{ color: job.accent, background: `${job.accent}14` }}
                >
                  Education
                </span>
              )}
            </div>
            <span className="font-display font-bold text-2xl text-white/[0.06] leading-none select-none pointer-events-none" aria-hidden>
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Company + role */}
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1">
            {job.company}
          </h3>
          <p className="font-mono text-[12px] text-slate-500 mb-5">
            {job.role} · {job.location}
          </p>

          {/* Bullets */}
          <ul className="space-y-2.5 mb-6">
            {job.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-[13px] text-slate-400 leading-relaxed">
                <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: job.accent }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {job.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/[0.06] text-slate-500"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-28 relative z-10" ref={ref}>
      {/* Ambient glow — violet */}
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-[350px] h-[300px] rounded-full bg-violet-700/5 blur-[120px]" />

      {/* Decorative stickers */}
      <FloatingSticker src={trophySticker} size={58} rotate={9} className="top-12 left-[5%] hidden md:block" floatDuration={6.5} />
      <FloatingSticker src={gearSticker} size={48} rotate={-12} opacity={0.9} className="bottom-10 right-[6%] hidden lg:block" floatDuration={8} floatDelay={1.5} />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-[10px] text-violet-400/60 tracking-[0.3em] uppercase">02 / Experience</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </motion.div>

        <motion.h2
          className="font-display font-bold text-3xl lg:text-4xl mb-12 gradient-text-violet"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Where I've Built Impact
        </motion.h2>

        {/* Vertical timeline */}
        <div className="relative">
          {jobs.map((job, i) => (
            <TimelineItem key={job.company} job={job} index={i} isLast={i === jobs.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
