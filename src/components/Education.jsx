import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Education() {
  const { education } = portfolioData

  return (
    <section
      id="education"
      className="relative bg-[#E9EEF5]/55 py-20 transition-colors duration-300 dark:bg-[#162241] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title={education.title}
          subtitle={education.subtitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -5 }}
          className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#101B35] via-[#1B2E5E] to-[#3457D5] p-8 text-[#F8FAFC] shadow-2xl sm:p-12"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D6AD60]/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#3457D5]/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D6AD60]/45 bg-[#202938]/75 text-[#D6AD60] shadow-lg">
              <GraduationCap className="h-8 w-8" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AD60]/40 bg-[#D6AD60]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#D6AD60]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Undergraduate Qualification
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-[#E9EEF5]">
                  <Calendar className="h-3.5 w-3.5 text-[#D6AD60]" />
                  Class of {education.graduationYear}
                </span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {education.qualification}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-base font-medium text-[#D6AD60] sm:text-lg">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{education.institution}</span>
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#E9EEF5]/90">
                {education.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {education.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
