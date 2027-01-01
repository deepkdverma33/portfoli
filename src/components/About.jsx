import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Award, BookOpen, Briefcase, Compass, Download, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { useToast } from '../context/hooks'
import SectionHeading from './SectionHeading'

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReducedMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return

    let frameId
    const duration = 1100
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(target * eased))
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [isInView, target, prefersReducedMotion])

  const displayedCount = prefersReducedMotion && isInView ? target : count

  return (
    <span ref={ref}>
      {displayedCount}
      {suffix}
    </span>
  )
}

const statIcons = {
  teaching: BookOpen,
  business: Briefcase,
  degree: Award,
  fields: Compass,
}

export default function About() {
  const { showToast } = useToast()

  const handleCvClick = () => {
    if (portfolioData.personalInfo.cv.isPlaceholder) {
      showToast(
        'Downloaded CV-Placeholder.txt. Replace it with your PDF in public/resume/ and update src/data/portfolioData.js.',
        'CV Placeholder Ready'
      )
    }
  }

  return (
    <section
      id="about"
      className="relative bg-[#E9EEF5]/55 py-20 transition-colors duration-300 dark:bg-[#162241] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & Background"
          title={portfolioData.about.title}
          subtitle={portfolioData.about.subtitle}
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl border-2 border-[#D6AD60]/50"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-3xl bg-[#101B35] shadow-2xl">
                <img
                  src={portfolioData.personalInfo.profileImage}
                  alt={portfolioData.personalInfo.profileImageAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101B35] via-[#101B35]/80 to-transparent p-6 text-[#F8FAFC]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-xl font-semibold">
                        {portfolioData.personalInfo.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#E9EEF5]/85">
                        <MapPin className="h-3.5 w-3.5 text-[#D6AD60]" />
                        {portfolioData.personalInfo.location} • Star Director
                      </p>
                    </div>
                    <a
                      href={portfolioData.personalInfo.cv.fileUrl}
                      download={portfolioData.personalInfo.cv.fileName}
                      onClick={handleCvClick}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D6AD60] px-3.5 py-2 text-xs font-semibold text-[#101B35] transition hover:bg-[#e7c178]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{portfolioData.personalInfo.cv.label}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 rounded-3xl border border-[#101B35]/8 bg-white p-7 shadow-lg shadow-[#101B35]/5 dark:border-[#E9EEF5]/10 dark:bg-[#202938] sm:p-9">
              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#202938]/90 dark:text-[#E9EEF5]/90 sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.about.stats.map((stat, index) => {
            const Icon = statIcons[stat.id] || Award
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-[#101B35]/8 bg-white p-6 shadow-md shadow-[#101B35]/5 transition hover:border-[#3457D5]/35 hover:shadow-xl dark:border-[#E9EEF5]/10 dark:bg-[#202938] dark:hover:border-[#D6AD60]/45"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3457D5]/10 text-[#3457D5] transition group-hover:bg-[#3457D5] group-hover:text-[#F8FAFC] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60] dark:group-hover:bg-[#D6AD60] dark:group-hover:text-[#101B35]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="h-1.5 w-8 rounded-full bg-[#D6AD60]/60" aria-hidden="true" />
                </div>

                <p className="font-display mt-5 text-3xl font-semibold text-[#101B35] dark:text-[#F8FAFC] sm:text-4xl">
                  {stat.numericValue !== null ? (
                    <AnimatedCounter target={stat.numericValue} suffix={stat.suffix} />
                  ) : (
                    stat.displayValue
                  )}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#202938] dark:text-[#F8FAFC]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-[#202938]/65 dark:text-[#E9EEF5]/65">
                  {stat.caption}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
