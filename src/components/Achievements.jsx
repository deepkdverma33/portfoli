import { motion } from 'framer-motion'
import { Award, Briefcase, Compass, GraduationCap, PlusCircle, ShieldCheck, Star } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const highlightIcons = {
  'hl-teaching': Award,
  'hl-business': Briefcase,
  'hl-degree': GraduationCap,
  'hl-leadership': Star,
  'hl-versatility': Compass,
}

export default function Achievements() {
  const { achievements } = portfolioData

  return (
    <section
      id="achievements"
      className="relative bg-[#E9EEF5]/55 py-20 transition-colors duration-300 dark:bg-[#162241] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones & Recognition"
          title={achievements.title}
          subtitle={achievements.subtitle}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.coreHighlights.map((item, idx) => {
            const Icon = highlightIcons[item.id] || ShieldCheck
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col justify-between rounded-3xl border border-[#101B35]/10 bg-white p-7 shadow-lg shadow-[#101B35]/5 transition hover:border-[#3457D5]/40 hover:shadow-xl dark:border-[#E9EEF5]/10 dark:bg-[#202938] dark:hover:border-[#D6AD60]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#101B35] text-[#D6AD60] transition group-hover:bg-[#3457D5] group-hover:text-[#F8FAFC] dark:bg-[#101B35]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#3457D5]/10 px-3 py-1 text-xs font-bold text-[#3457D5] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60]">
                      {item.metric}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202938]/60 dark:text-[#E9EEF5]/60">
                    {item.category}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-[#101B35] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#202938]/85 dark:text-[#E9EEF5]/85">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#3457D5] dark:text-[#D6AD60]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verified Career Highlight</span>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-[#101B35] dark:text-[#F8FAFC]">
              Editable Awards, Certificates &amp; Milestones
            </h3>
            <span className="text-xs font-medium text-[#202938]/70 dark:text-[#E9EEF5]/70">
              Customize in <code className="rounded bg-[#101B35]/8 px-1.5 py-0.5 dark:bg-white/10">src/data/portfolioData.js</code>
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {achievements.editableSlots.map((slot, idx) => (
              <motion.article
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl border-2 border-dashed border-[#D6AD60]/45 bg-white/65 p-6 transition hover:border-[#D6AD60] hover:bg-white dark:bg-[#202938]/60 dark:hover:bg-[#202938]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD60]">
                    <PlusCircle className="h-4 w-4" />
                    {slot.type}
                  </span>
                  <span className="rounded-lg bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-semibold text-[#202938] dark:bg-[#101B35] dark:text-[#E9EEF5]">
                    {slot.year}
                  </span>
                </div>

                <h4 className="mt-4 text-base font-bold text-[#101B35] dark:text-[#F8FAFC]">
                  {slot.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-[#3457D5] dark:text-[#D6AD60]">
                  {slot.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#202938]/75 dark:text-[#E9EEF5]/75">
                  {slot.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
