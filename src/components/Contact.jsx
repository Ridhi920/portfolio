import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import FloatingSticker from './FloatingSticker'
import letterSticker from '../assets/stickers/letter.png'
import sparklesSticker from '../assets/stickers/sparkles.png'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('ridhisoni920@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const links = [
    { label: 'Email', value: 'ridhisoni920@gmail.com', href: 'mailto:ridhisoni920@gmail.com', action: copyEmail },
    { label: 'LinkedIn', value: 'linkedin.com/in/ridhisoni920', href: 'https://linkedin.com/in/ridhisoni920' },
    { label: 'GitHub', value: 'github.com/Ridhi920', href: 'https://github.com/Ridhi920' },
    { label: 'Phone', value: '+91-8004158359', href: 'tel:+918004158359' },
  ]

  return (
    <section id="contact" className="py-28 relative z-10" ref={ref}>
      {/* Ambient glow — rose */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] rounded-full bg-rose-700/6 blur-[110px]" />

      {/* Decorative stickers */}
      <FloatingSticker src={letterSticker} size={58} rotate={-10} className="top-16 right-[8%] hidden md:block" floatDuration={7} />
      <FloatingSticker src={sparklesSticker} size={44} rotate={10} opacity={0.9} className="top-1/2 left-[6%] hidden lg:block" floatDuration={5.5} floatDelay={1.3} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-[10px] text-rose-400/60 tracking-[0.3em] uppercase">05 / Contact</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-4 gradient-text-rose">
              Open to the Right Opportunity
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              I'm actively looking for full-time SDE / AI engineering roles. If you're building
              something interesting — especially at the intersection of AI and scalable systems —
              I'd love to talk.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['Full-time', 'Remote-friendly', 'SDE / AI Engineer', 'Backend / Full Stack'].map((t) => (
                <span key={t} className="font-mono text-xs px-3 py-1.5 rounded-full border border-rose-500/20 text-rose-400/80">
                  {t}
                </span>
              ))}
            </div>

            <a href="mailto:ridhisoni920@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-rose-500/20">
              Send an Email
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Links */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.08 }}
              >
                {l.action ? (
                  <button
                    onClick={l.action}
                    className="w-full glass rounded-xl p-4 flex items-center justify-between hover:border-rose-500/20 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-slate-700 uppercase tracking-wider w-16 text-left">{l.label}</span>
                      <span className="font-mono text-sm text-slate-300 group-hover:text-white transition-colors duration-200">{l.value}</span>
                    </div>
                    <span className={`font-mono text-xs transition-all duration-200 ${
                      copied ? 'text-emerald-400' : 'text-slate-600 group-hover:text-rose-400'
                    }`}>
                      {copied ? '✓ Copied' : 'Copy'}
                    </span>
                  </button>
                ) : (
                  <a href={l.href}
                    target={l.href.startsWith('mailto') || l.href.startsWith('tel') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="w-full glass rounded-xl p-4 flex items-center justify-between hover:border-rose-500/20 transition-all duration-200 group block"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-slate-700 uppercase tracking-wider w-16">{l.label}</span>
                      <span className="font-mono text-sm text-slate-300 group-hover:text-white transition-colors duration-200">{l.value}</span>
                    </div>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      className="text-slate-700 group-hover:text-rose-400 transition-colors duration-200 flex-shrink-0">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/[0.04] text-center">
        <p className="font-mono text-xs text-slate-800">
          Ridhi Soni © {new Date().getFullYear()}
        </p>
      </div>
    </section>
  )
}
