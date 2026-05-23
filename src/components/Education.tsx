import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/resume'
import { SectionLabel } from './About'

export default function Education() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <SectionLabel>Education</SectionLabel>
        <h2 className="mb-12 text-2xl font-semibold text-[#e2e2e2] sm:text-3xl">
          Academic background
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' }}
              className="rounded-xl border border-[#2a2a2a] bg-[#161616] p-6"
            >
              <div className="mb-3 flex items-center gap-2 text-[#6366f1]">
                <GraduationCap size={16} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {edu.period}
                </span>
              </div>

              <h3 className="mb-1 text-base font-semibold text-[#e2e2e2]">{edu.degree}</h3>
              <p className="mb-3 text-sm text-[#6b6b6b]">{edu.school}</p>

              <div className="flex items-center gap-1.5 text-xs text-[#6b6b6b]">
                <MapPin size={11} />
                {edu.location}
                {edu.note && (
                  <span className="ml-2 rounded bg-[#6366f1]/10 px-1.5 py-0.5 text-[#6366f1]">
                    {edu.note}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
