import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Monitor,
  Database,
  Server,
  Cloud,
  FlaskConical,
  Layers,
  Sparkles,
} from 'lucide-react'
import { skillGroups } from '../data/resume'
import { SectionLabel } from './About'

const ICONS: Record<string, React.ReactNode> = {
  Monitor: <Monitor size={15} />,
  Database: <Database size={15} />,
  Server: <Server size={15} />,
  Cloud: <Cloud size={15} />,
  FlaskConical: <FlaskConical size={15} />,
  Layers: <Layers size={15} />,
  Sparkles: <Sparkles size={15} />,
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <SectionLabel>Skills</SectionLabel>
        <h2 className="mb-12 text-2xl font-semibold text-[#e2e2e2] sm:text-3xl">
          Technologies & tools
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
              className="rounded-xl border border-[#2a2a2a] bg-[#161616] p-5"
            >
              <div className="mb-4 flex items-center gap-2 text-[#6366f1]">
                {ICONS[group.icon]}
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {group.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#2a2a2a] bg-[#1e1e1e] px-2.5 py-1 text-xs text-[#6b6b6b] transition-all hover:border-[#6366f1]/40 hover:text-[#e2e2e2]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
