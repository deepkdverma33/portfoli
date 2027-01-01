import { motion } from 'framer-motion'
import { BookOpen, Briefcase, CheckCircle2, Clock } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-[#F8FAFC] py-20 transition-colors duration-300 dark:bg-[#101B35] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title={portfolioData.experience.title}
          subtitle={portfolioData.experience.subtitle}
        />

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div
            className="absolute bottom-0 left-6 top-0 w-[2px] bg-gradient-to-b from-[#3457D5] via-[#D6AD60] to-[#3457D5]/30 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {portfolioData.experience.items.map((item, idx) => {
              const isLeft = idx % 2 === 0
              const Icon = idx === 0 ? BookOpen : Briefcase

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div
                    className="absolute left-6 top-7 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl border-4 border-[#F8FAFC] bg-[#101B35] text-[#D6AD60] shadow-lg dark:border-[#101B35] dark:bg-[#3457D5] dark:text-[#F8FAFC] md:left-1/2"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="group rounded-3xl border border-[#101B35]/10 bg-white p-6 shadow-lg shadow-[#101B35]/5 transition hover:border-[#3457D5]/40 hover:shadow-2xl dark:border-[#E9EEF5]/10 dark:bg-[#202938] dark:hover:border-[#D6AD60]/45 sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3457D5]/10 px-3 py-1 text-xs font-semibold text-[#3457D5] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60]">
                          <Clock className="h-3.5 w-3.5" />
                          {item.duration}
                        </span>
                        <span className="font-display text-2xl font-semibold text-[#D6AD60]">
                          {item.index}
                        </span>
                      </div>

                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#202938]/60 dark:text-[#E9EEF5]/60">
                        {item.sector}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                        {item.position}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#202938]/85 dark:text-[#E9EEF5]/85 sm:text-base">
                        {item.description}
                      </p>

                      <div className="mt-5 border-t border-[#101B35]/8 pt-5 dark:border-[#E9EEF5]/10">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#101B35] dark:text-[#D6AD60]">
                          Key Responsibilities
                        </p>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {item.responsibilities.map((resp) => (
                            <li
                              key={resp}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#202938]/85 dark:text-[#E9EEF5]/85 sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3457D5] dark:text-[#D6AD60]" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
