import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/resume'
import { SectionLabel } from './About'

export default function Experience() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mb-12 text-2xl font-semibold text-[#e2e2e2] sm:text-3xl">
          Professional background
        </h2>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#2a2a2a] hidden sm:block" />

          <div className="flex flex-col gap-12">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="flex gap-6"
              >
                {/* Timeline dot */}
                <div className="relative hidden sm:flex flex-col items-center">
                  <div className="mt-1.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#6366f1] bg-[#0d0d0d]">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 rounded-xl border border-[#2a2a2a] bg-[#161616] p-6">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={14} className="text-[#6366f1]" />
                        <span className="text-xs font-medium uppercase tracking-wider text-[#6366f1]">
                          {job.company}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#e2e2e2]">{job.role}</h3>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#1e1e1e] px-3 py-1 text-xs text-[#6b6b6b]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {job.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-sm text-[#6b6b6b] leading-relaxed">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6366f1]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
