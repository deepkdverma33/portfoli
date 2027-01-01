import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Briefcase, Layers, Sparkles } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const categoryIcons = {
  educational: BookOpen,
  business: Briefcase,
  personal: Sparkles,
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { skills } = portfolioData

  const visibleCategories =
    selectedCategory === 'all'
      ? skills.categories
      : skills.categories.filter((cat) => cat.id === selectedCategory)

  return (
    <section
      id="skills"
      className="relative bg-[#F8FAFC] py-20 transition-colors duration-300 dark:bg-[#101B35] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title={skills.title}
          subtitle={skills.subtitle}
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] ${
              selectedCategory === 'all'
                ? 'bg-[#101B35] text-[#F8FAFC] shadow-md dark:bg-[#D6AD60] dark:text-[#101B35]'
                : 'border border-[#101B35]/12 bg-white text-[#202938] hover:border-[#3457D5]/40 dark:border-[#E9EEF5]/15 dark:bg-[#202938] dark:text-[#E9EEF5]'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>All Domains</span>
          </button>

          {skills.categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Sparkles
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] ${
                  isActive
                    ? 'bg-[#3457D5] text-[#F8FAFC] shadow-md dark:bg-[#D6AD60] dark:text-[#101B35]'
                    : 'border border-[#101B35]/12 bg-white text-[#202938] hover:border-[#3457D5]/40 dark:border-[#E9EEF5]/15 dark:bg-[#202938] dark:text-[#E9EEF5]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{cat.title}</span>
              </button>
            )
          })}
        </div>

        <div
          className={`mt-12 grid gap-7 ${
            visibleCategories.length === 1 ? 'mx-auto max-w-3xl' : 'lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, catIdx) => {
            const Icon = categoryIcons[category.id] || Sparkles
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="flex flex-col rounded-3xl border border-[#101B35]/10 bg-white p-7 shadow-lg shadow-[#101B35]/5 dark:border-[#E9EEF5]/10 dark:bg-[#202938]"
              >
                <div className="flex items-center gap-3.5 border-b border-[#101B35]/8 pb-5 dark:border-[#E9EEF5]/10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#3457D5]/10 text-[#3457D5] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#202938]/70 dark:text-[#E9EEF5]/70">
                      {category.tagline}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {category.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      whileHover={{ x: 4 }}
                      className="rounded-2xl border border-[#101B35]/8 bg-[#F8FAFC] p-3.5 transition hover:border-[#3457D5]/35 hover:bg-white dark:border-[#E9EEF5]/8 dark:bg-[#101B35]/60 dark:hover:border-[#D6AD60]/40 dark:hover:bg-[#101B35]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                          {skill.name}
                        </span>
                        <span className="rounded-lg bg-[#D6AD60]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#101B35] dark:text-[#D6AD60]">
                          {skill.focus}
                        </span>
                      </div>

                      {typeof skill.proficiency === 'number' && (
                        <div className="mt-2.5">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E9EEF5] dark:bg-[#202938]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.7 }}
                              className="h-full rounded-full bg-gradient-to-r from-[#3457D5] to-[#D6AD60]"
                            />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
