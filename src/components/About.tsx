import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { summary, stats } from '../data/resume'

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <SectionLabel>About</SectionLabel>
        <h2 className="mb-8 text-2xl font-semibold text-[#e2e2e2] sm:text-3xl">
          Building interfaces people love to use
        </h2>

        <p className="mb-12 max-w-2xl text-[#6b6b6b] leading-relaxed">
          {summary}
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-[#2a2a2a] bg-[#161616] px-6 py-5"
            >
              <p className="text-2xl font-semibold text-[#e2e2e2]">{value}</p>
              <p className="mt-1 text-sm text-[#6b6b6b]">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#6366f1]">
      {children}
    </p>
  )
}
