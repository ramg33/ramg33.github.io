import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { personal } from '../data/resume'
import { SectionLabel } from './About'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="rounded-2xl border border-[#2a2a2a] bg-[#161616] p-10 text-center sm:p-16"
      >
        <SectionLabel>Contact</SectionLabel>
        <h2 className="mb-4 text-2xl font-semibold text-[#e2e2e2] sm:text-3xl">
          Let's work together
        </h2>
        <p className="mx-auto mb-10 max-w-md text-[#6b6b6b] leading-relaxed">
          I'm open to new opportunities and collaborations. Feel free to reach out via LinkedIn or email.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#6366f1] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#4f46e5]"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#1e1e1e] px-6 py-3 text-sm font-medium text-[#e2e2e2] transition-all hover:border-[#6366f1] hover:text-[#6366f1]"
          >
            <Mail size={15} />
            {personal.email}
          </a>
        </div>
      </motion.div>
    </section>
  )
}
