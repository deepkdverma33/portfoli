import { motion } from 'framer-motion'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { isPlaceholderValue, portfolioData } from '../data/portfolioData'
import { useToast } from '../context/hooks'
import { FacebookIcon, LinkedinIcon } from './SocialIcons'

export default function Footer() {
  const { showToast } = useToast()
  const { personalInfo, navigation, contact, footer } = portfolioData

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSocialClick = (event, label, value, isEmail = false) => {
    if (isPlaceholderValue(value)) {
      event.preventDefault()
      showToast(
        `Update ${label} in src/data/portfolioData.js before publishing.`,
        `${label} Placeholder`
      )
      return
    }
    if (isEmail) {
      event.preventDefault()
      window.location.href = `mailto:${value}`
    }
  }

  const socialLinks = [
    { label: 'LinkedIn', href: contact.linkedin, icon: LinkedinIcon, isEmail: false },
    { label: 'Facebook', href: contact.facebook, icon: FacebookIcon, isEmail: false },
    { label: 'Email', href: contact.email, icon: Mail, isEmail: true },
  ]

  return (
    <footer className="relative border-t border-[#D6AD60]/20 bg-[#101B35] text-[#F8FAFC]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6AD60]/45 bg-[#202938]">
                <span className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {personalInfo.initials}
                </span>
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#D6AD60]" />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#F8FAFC]">
                  {personalInfo.name}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6AD60]">
                  {personalInfo.tagline}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E9EEF5]/80">
              {footer.shortIntro}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon
                const isUnset = isPlaceholderValue(item.href)
                const href = isUnset ? '#contact' : item.isEmail ? `mailto:${item.href}` : item.href
                return (
                  <a
                    key={item.label}
                    href={href}
                    target={!isUnset && !item.isEmail ? '_blank' : undefined}
                    rel={!isUnset && !item.isEmail ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    onClick={(e) => handleSocialClick(e, item.label, item.href, item.isEmail)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#202938]/80 text-[#E9EEF5] transition hover:border-[#D6AD60] hover:text-[#D6AD60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6AD60]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className="text-sm text-[#E9EEF5]/80 transition hover:text-[#D6AD60]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6AD60]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E9EEF5]/80">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D6AD60]" />
                <span>{contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D6AD60]" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#D6AD60]" />
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-[#E9EEF5]/70">{footer.copyright}</p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D6AD60]/40 bg-[#202938] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#D6AD60] hover:bg-[#3457D5]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#D6AD60]" />
          </motion.button>
        </div>
      </motion.div>
    </footer>
  )
}
