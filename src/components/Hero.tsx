import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { personal } from '../data/resume'

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-2xl"
      >
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#6366f1]">
          {personal.role}
        </p>

        <h1 className="mb-6 text-5xl font-semibold leading-tight tracking-tight text-[#e2e2e2] sm:text-6xl lg:text-7xl">
          {personal.name}
        </h1>

        <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-[#6b6b6b]">
          {personal.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#6366f1] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#4f46e5]"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#161616] px-5 py-2.5 text-sm font-medium text-[#e2e2e2] transition-all hover:border-[#6366f1] hover:text-[#6366f1]"
          >
            <Mail size={15} />
            Get in touch
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#6b6b6b]">scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-[#6b6b6b] to-transparent" />
      </motion.div>
    </section>
  )
}
