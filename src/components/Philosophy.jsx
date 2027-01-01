import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Philosophy() {
  const { philosophy } = portfolioData

  return (
    <section
      id="philosophy"
      className="relative overflow-hidden bg-[#101B35] py-20 text-[#F8FAFC] sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-[#3457D5]/22 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#D6AD60]/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={philosophy.eyebrow}
          title={philosophy.title}
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 rounded-3xl border border-[#D6AD60]/25 bg-[#202938]/55 p-8 shadow-2xl backdrop-blur-md sm:p-12 lg:p-14"
        >
          <div
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6AD60]/40 bg-[#D6AD60]/12 text-[#D6AD60]"
            aria-hidden="true"
          >
            <Quote className="h-7 w-7" />
          </div>

          <blockquote className="space-y-6">
            {philosophy.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`${
                  idx === 0
                    ? 'font-display text-2xl font-medium leading-relaxed text-[#F8FAFC] sm:text-3xl'
                    : 'text-base leading-relaxed text-[#E9EEF5]/90 sm:text-lg'
                }`}
              >
                {idx === 0 ? `“${paragraph}` : paragraph}
                {idx === philosophy.paragraphs.length - 1 ? '”' : ''}
              </motion.p>
            ))}
          </blockquote>

          <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
            <span className="h-[2px] w-10 bg-[#D6AD60]" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-wide text-[#D6AD60]">
              {portfolioData.personalInfo.name}
            </span>
            <span className="text-xs text-[#E9EEF5]/65">
              • Educator &amp; Star Director
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
