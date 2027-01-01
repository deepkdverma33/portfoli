import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { isPlaceholderValue, portfolioData } from '../data/portfolioData'
import { useToast } from '../context/hooks'
import { FacebookIcon, LinkedinIcon } from './SocialIcons'
import SectionHeading from './SectionHeading'

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const { contact } = portfolioData
  const { showToast } = useToast()

  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' })

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    if (isPlaceholderValue(contact.formEndpoint)) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'Contact form submission requires configuring contact.formEndpoint in src/data/portfolioData.js (for example, a Formspree, Web3Forms, or custom API endpoint). Your message was not transmitted.',
      })
      return
    }

    setSubmitState({ status: 'submitting', message: '' })

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`)
      }

      setFormData(initialForm)
      setSubmitState({
        status: 'success',
        message: 'Thank you. Your message has been sent successfully.',
      })
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error instanceof Error
            ? `Unable to send your message right now (${error.message}). Please try again later or reach out directly.`
            : 'Unable to send your message right now. Please try again later.',
      })
    }
  }

  const handleLinkClick = (event, label, value, type) => {
    if (isPlaceholderValue(value)) {
      event.preventDefault()
      showToast(
        `Replace ${value} with your actual ${label} in src/data/portfolioData.js.`,
        `${label} Configuration Required`
      )
      return
    }
    if (type === 'email') {
      event.preventDefault()
      window.location.href = `mailto:${value}`
    } else if (type === 'phone') {
      event.preventDefault()
      window.location.href = `tel:${value.replace(/\s+/g, '')}`
    }
  }

  const contactItems = [
    {
      label: 'Email',
      value: contact.email,
      icon: Mail,
      type: 'email',
      href: isPlaceholderValue(contact.email) ? '#contact' : `mailto:${contact.email}`,
    },
    {
      label: 'Phone',
      value: contact.phone,
      icon: Phone,
      type: 'phone',
      href: isPlaceholderValue(contact.phone) ? '#contact' : `tel:${contact.phone.replace(/\s+/g, '')}`,
    },
    {
      label: 'Location',
      value: contact.location,
      icon: MapPin,
      type: 'text',
      href: null,
    },
    {
      label: 'LinkedIn',
      value: contact.linkedin,
      icon: LinkedinIcon,
      type: 'url',
      href: isPlaceholderValue(contact.linkedin) ? '#contact' : contact.linkedin,
    },
    {
      label: 'Facebook',
      value: contact.facebook,
      icon: FacebookIcon,
      type: 'url',
      href: isPlaceholderValue(contact.facebook) ? '#contact' : contact.facebook,
    },
  ]

  return (
    <section
      id="contact"
      className="relative bg-[#F8FAFC] py-20 transition-colors duration-300 dark:bg-[#101B35] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#101B35]/10 bg-white p-7 shadow-lg shadow-[#101B35]/5 dark:border-[#E9EEF5]/10 dark:bg-[#202938] sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                Contact Details
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#202938]/75 dark:text-[#E9EEF5]/75">
                Reach out for educational collaborations, leadership consultations, or professional opportunities.
              </p>

              <div className="mt-6 space-y-3.5">
                {contactItems.map((item) => {
                  const Icon = item.icon
                  const isUnset = item.type !== 'text' && isPlaceholderValue(item.value)

                  const content = (
                    <div className="flex items-center gap-4 rounded-2xl border border-[#101B35]/8 bg-[#F8FAFC] p-4 transition hover:border-[#3457D5]/35 hover:bg-white dark:border-[#E9EEF5]/10 dark:bg-[#101B35]/60 dark:hover:border-[#D6AD60]/40 dark:hover:bg-[#101B35]">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3457D5]/10 text-[#3457D5] dark:bg-[#D6AD60]/15 dark:text-[#D6AD60]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#202938]/60 dark:text-[#E9EEF5]/60">
                          {item.label}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                          {item.value}
                        </p>
                      </div>
                      {isUnset && (
                        <span className="shrink-0 rounded-md bg-[#D6AD60]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#101B35] dark:text-[#D6AD60]">
                          Edit
                        </span>
                      )}
                    </div>
                  )

                  if (!item.href) {
                    return <div key={item.label}>{content}</div>
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.type === 'url' && !isUnset ? '_blank' : undefined}
                      rel={item.type === 'url' && !isUnset ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleLinkClick(e, item.label, item.value, item.type)}
                      className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3457D5]"
                    >
                      {content}
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#101B35]/10 bg-white p-7 shadow-lg shadow-[#101B35]/5 dark:border-[#E9EEF5]/10 dark:bg-[#202938] sm:p-9"
            >
              <h3 className="font-display text-2xl font-semibold text-[#101B35] dark:text-[#F8FAFC]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#202938]/75 dark:text-[#E9EEF5]/75">
                All fields are validated before submission.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#101B35] dark:text-[#E9EEF5]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-2 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#101B35] placeholder:text-[#202938]/45 focus:outline-none focus:ring-2 dark:bg-[#101B35]/70 dark:text-[#F8FAFC] dark:placeholder:text-[#E9EEF5]/40 ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-[#101B35]/15 focus:border-[#3457D5] focus:ring-[#3457D5]/25 dark:border-[#E9EEF5]/15 dark:focus:border-[#D6AD60] dark:focus:ring-[#D6AD60]/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-[0.14em] text-[#101B35] dark:text-[#E9EEF5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#101B35] placeholder:text-[#202938]/45 focus:outline-none focus:ring-2 dark:bg-[#101B35]/70 dark:text-[#F8FAFC] dark:placeholder:text-[#E9EEF5]/40 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-[#101B35]/15 focus:border-[#3457D5] focus:ring-[#3457D5]/25 dark:border-[#E9EEF5]/15 dark:focus:border-[#D6AD60] dark:focus:ring-[#D6AD60]/25'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#101B35] dark:text-[#E9EEF5]"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-2 w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#101B35] placeholder:text-[#202938]/45 focus:outline-none focus:ring-2 dark:bg-[#101B35]/70 dark:text-[#F8FAFC] dark:placeholder:text-[#E9EEF5]/40 ${
                    errors.subject
                      ? 'border-red-500 focus:ring-red-500/30'
                      : 'border-[#101B35]/15 focus:border-[#3457D5] focus:ring-[#3457D5]/25 dark:border-[#E9EEF5]/15 dark:focus:border-[#D6AD60] dark:focus:ring-[#D6AD60]/25'
                  }`}
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#101B35] dark:text-[#E9EEF5]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#101B35] placeholder:text-[#202938]/45 focus:outline-none focus:ring-2 dark:bg-[#101B35]/70 dark:text-[#F8FAFC] dark:placeholder:text-[#E9EEF5]/40 ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-500/30'
                      : 'border-[#101B35]/15 focus:border-[#3457D5] focus:ring-[#3457D5]/25 dark:border-[#E9EEF5]/15 dark:focus:border-[#D6AD60] dark:focus:ring-[#D6AD60]/25'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status !== 'idle' && submitState.status !== 'submitting' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                    submitState.status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : submitState.status === 'unconfigured'
                      ? 'border-[#D6AD60]/50 bg-[#D6AD60]/12 text-[#101B35] dark:bg-[#D6AD60]/15 dark:text-[#F8FAFC]'
                      : 'border-red-500/35 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                  }`}
                >
                  {submitState.status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D6AD60]" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {submitState.status === 'success'
                        ? 'Message Delivered'
                        : submitState.status === 'unconfigured'
                        ? 'Email Backend Configuration Required'
                        : 'Delivery Error'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">{submitState.message}</p>
                    {submitState.status === 'unconfigured' && !isPlaceholderValue(contact.email) && (
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          formData.subject
                        )}&body=${encodeURIComponent(
                          `From: ${formData.fullName} (${formData.email})\n\n${formData.message}`
                        )}`}
                        className="mt-2 inline-block text-xs font-bold underline"
                      >
                        Open in default email client instead
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#202938]/65 dark:text-[#E9EEF5]/65">
                  {isPlaceholderValue(contact.formEndpoint)
                    ? 'Backend endpoint not configured yet (edit contact.formEndpoint).'
                    : 'Direct email delivery active.'}
                </p>

                <motion.button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3457D5] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#3457D5]/25 transition hover:bg-[#101B35] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#D6AD60] dark:text-[#101B35] dark:hover:bg-[#e5be74]"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
