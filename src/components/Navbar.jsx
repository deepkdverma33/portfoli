import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { useTheme } from '../context/hooks'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id)
    const observers = []

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.05,
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    })

    return () => {
      observers.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const scrollToSection = (id) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-navbar py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('home')
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] rounded-xl"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#101B35] text-[#F8FAFC] shadow-md ring-1 ring-[#D6AD60]/40 transition-transform duration-300 group-hover:scale-105 dark:bg-[#202938]">
            <span className="font-display text-lg font-semibold tracking-wider">
              {portfolioData.personalInfo.initials}
            </span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#D6AD60]" />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-bold tracking-tight text-[#101B35] dark:text-[#F8FAFC]">
              {portfolioData.personalInfo.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3457D5] dark:text-[#D6AD60]">
              Educator &amp; Leader
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className={`group relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] rounded-lg ${
                    isActive
                      ? 'text-[#3457D5] dark:text-[#D6AD60]'
                      : 'text-[#202938]/85 hover:text-[#101B35] dark:text-[#E9EEF5]/80 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0.5 left-3.5 right-3.5 h-[2px] origin-left rounded-full transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100 bg-gradient-to-r from-[#3457D5] to-[#D6AD60]'
                        : 'scale-x-0 bg-[#3457D5] group-hover:scale-x-100 dark:bg-[#D6AD60]'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#101B35]/12 bg-white/80 text-[#101B35] shadow-sm transition hover:border-[#3457D5]/40 hover:text-[#3457D5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:border-[#E9EEF5]/15 dark:bg-[#202938]/85 dark:text-[#F8FAFC] dark:hover:border-[#D6AD60]/50 dark:hover:text-[#D6AD60]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('contact')
            }}
            className="hidden items-center gap-1.5 rounded-xl bg-[#101B35] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#3457D5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:bg-[#D6AD60] dark:text-[#101B35] dark:hover:bg-[#e5be74] sm:inline-flex"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#101B35]/12 bg-white/85 text-[#101B35] transition hover:border-[#3457D5]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5] dark:border-[#E9EEF5]/15 dark:bg-[#202938]/85 dark:text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#101B35]/10 bg-[#F8FAFC]/95 backdrop-blur-xl dark:border-[#E9EEF5]/10 dark:bg-[#101B35]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {portfolioData.navigation.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-[#3457D5]/10 text-[#3457D5] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60]'
                        : 'text-[#202938] hover:bg-[#E9EEF5]/70 dark:text-[#E9EEF5] dark:hover:bg-[#202938]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#D6AD60]" />}
                  </a>
                )
              })}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#3457D5] px-4 py-3 text-sm font-semibold text-[#F8FAFC] shadow-md transition hover:bg-[#101B35] dark:bg-[#D6AD60] dark:text-[#101B35]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
