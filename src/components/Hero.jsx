import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react'
import { isPlaceholderValue, portfolioData } from '../data/portfolioData'
import { useToast } from '../context/hooks'
import { FacebookIcon, LinkedinIcon } from './SocialIcons'

export default function Hero() {
  const { showToast } = useToast()
  const [roleIndex, setRoleIndex] = useState(0)
  const roles = portfolioData.hero.rotatingRoles

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [roles.length])

  const scrollToTarget = (selector) => {
    const id = selector.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSocialClick = (event, label, rawUrl, isEmail = false) => {
    if (isPlaceholderValue(rawUrl)) {
      event.preventDefault()
      showToast(
        `Update ${label} in src/data/portfolioData.js before publishing so visitors can connect directly.`,
        `${label} Placeholder`
      )
      return
    }
    if (isEmail && !rawUrl.startsWith('mailto:')) {
      event.preventDefault()
      window.location.href = `mailto:${rawUrl}`
    }
  }

  const handleCvDownload = () => {
    if (portfolioData.personalInfo.cv.isPlaceholder) {
      showToast(
        'Downloaded CV-Placeholder.txt. Place your actual PDF resume in public/resume/ and update src/data/portfolioData.js.',
        'CV Placeholder Ready'
      )
    }
  }

  const socialItems = [
    {
      label: 'LinkedIn',
      href: portfolioData.contact.linkedin,
      icon: LinkedinIcon,
      isEmail: false,
    },
    {
      label: 'Facebook',
      href: portfolioData.contact.facebook,
      icon: FacebookIcon,
      isEmail: false,
    },
    {
      label: 'Email',
      href: portfolioData.contact.email,
      icon: Mail,
      isEmail: true,
    },
  ]

  return (
    <section
      id="home"
      className="relative flex min-h-[94vh] items-center overflow-hidden bg-[#F8FAFC] pb-16 pt-28 transition-colors duration-300 dark:bg-[#101B35] lg:min-h-screen lg:pb-20 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-mesh-drift absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#3457D5]/12 blur-[100px] dark:bg-[#3457D5]/22" />
        <div className="animate-mesh-drift absolute -bottom-24 right-0 h-[440px] w-[440px] rounded-full bg-[#D6AD60]/16 blur-[110px] dark:bg-[#D6AD60]/14" />
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#3457D5]/20 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-sm dark:border-[#D6AD60]/35 dark:bg-[#202938]/80">
            <span className="h-2 w-2 rounded-full bg-[#D6AD60]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#101B35] dark:text-[#D6AD60]">
              {portfolioData.personalInfo.tagline}
            </span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-[#101B35] dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {portfolioData.hero.greeting}{' '}
            <span className="bg-gradient-to-r from-[#101B35] via-[#3457D5] to-[#D6AD60] bg-clip-text text-transparent dark:from-[#F8FAFC] dark:via-[#E9EEF5] dark:to-[#D6AD60]">
              {portfolioData.personalInfo.name}
            </span>
          </h1>

          <div className="mt-4 flex min-h-[2.75rem] items-center gap-3">
            <span className="h-[2px] w-8 shrink-0 bg-[#D6AD60]" aria-hidden="true" />
            <div className="relative h-9 flex-1 overflow-hidden sm:h-10">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-xl font-semibold tracking-tight text-[#3457D5] dark:text-[#D6AD60] sm:text-2xl"
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#202938]/85 dark:text-[#E9EEF5]/85 sm:text-lg">
            {portfolioData.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToTarget(portfolioData.hero.primaryCta.target)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#3457D5] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#3457D5]/25 transition hover:bg-[#101B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:hover:bg-[#4467e3]"
            >
              <span>{portfolioData.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToTarget(portfolioData.hero.secondaryCta.target)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#101B35]/20 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#101B35] shadow-sm transition hover:border-[#3457D5] hover:text-[#3457D5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:border-[#D6AD60]/40 dark:bg-[#202938] dark:text-[#F8FAFC] dark:hover:border-[#D6AD60] dark:hover:text-[#D6AD60]"
            >
              <span>{portfolioData.hero.secondaryCta.label}</span>
            </motion.button>

            <a
              href={portfolioData.personalInfo.cv.fileUrl}
              download={portfolioData.personalInfo.cv.fileName}
              onClick={handleCvDownload}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#202938] transition hover:bg-[#E9EEF5] hover:text-[#101B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:text-[#E9EEF5] dark:hover:bg-[#202938]"
            >
              <Download className="h-4 w-4 text-[#D6AD60]" />
              <span>{portfolioData.personalInfo.cv.label}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#101B35]/10 pt-6 dark:border-[#E9EEF5]/10">
            <div className="flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon
                const href = isPlaceholderValue(item.href)
                  ? '#contact'
                  : item.isEmail
                  ? `mailto:${item.href}`
                  : item.href
                return (
                  <motion.a
                    key={item.label}
                    href={href}
                    target={!isPlaceholderValue(item.href) && !item.isEmail ? '_blank' : undefined}
                    rel={!isPlaceholderValue(item.href) && !item.isEmail ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => handleSocialClick(e, item.label, item.href, item.isEmail)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#101B35]/12 bg-white text-[#101B35] shadow-sm transition hover:border-[#3457D5] hover:text-[#3457D5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:border-[#E9EEF5]/15 dark:bg-[#202938] dark:text-[#E9EEF5] dark:hover:border-[#D6AD60] dark:hover:text-[#D6AD60]"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                )
              })}
            </div>

            <div className="flex items-center gap-2 text-sm text-[#202938]/75 dark:text-[#E9EEF5]/75">
              <MapPin className="h-4 w-4 text-[#D6AD60]" />
              <span>Based in {portfolioData.personalInfo.location}</span>
              <span className="mx-1 text-[#D6AD60]">•</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#101B35] dark:text-[#F8FAFC]">
                <Award className="h-3.5 w-3.5 text-[#D6AD60]" />
                Star Director
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[410px]">
            <div
              className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#3457D5]/25 via-[#D6AD60]/20 to-[#101B35]/20 blur-2xl"
              aria-hidden="true"
            />

            <div
              className="absolute -inset-3 rounded-[44%_56%_48%_52%/50%_44%_56%_50%] border border-dashed border-[#D6AD60]/45"
              aria-hidden="true"
            />

            <div className="animate-float-slow relative overflow-hidden rounded-[44%_56%_48%_52%/50%_44%_56%_50%] border-4 border-white bg-gradient-to-br from-[#101B35] via-[#1B2E5E] to-[#3457D5] p-1.5 shadow-2xl dark:border-[#202938]">
              <img
                src={portfolioData.personalInfo.profileImage}
                alt={portfolioData.personalInfo.profileImageAlt}
                className="aspect-[5/6] w-full rounded-[42%_54%_46%_50%/48%_42%_54%_48%] object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="glass-panel absolute -left-2 bottom-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:-left-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3457D5] text-[#F8FAFC]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#101B35] dark:text-[#F8FAFC]">
                  {portfolioData.hero.badges[0].title}
                </p>
                <p className="text-[11px] text-[#202938]/75 dark:text-[#E9EEF5]/75">
                  {portfolioData.hero.badges[0].subtitle}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="glass-panel absolute -right-2 top-8 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:-right-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D6AD60] text-[#101B35]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#101B35] dark:text-[#F8FAFC]">
                  {portfolioData.hero.badges[1].title}
                </p>
                <p className="text-[11px] text-[#202938]/75 dark:text-[#E9EEF5]/75">
                  {portfolioData.hero.badges[1].subtitle}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
