import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-3xl flex-col ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
            light
              ? 'border-[#D6AD60]/40 bg-[#D6AD60]/10 text-[#D6AD60]'
              : 'border-[#3457D5]/20 bg-[#3457D5]/8 text-[#3457D5] dark:border-[#D6AD60]/35 dark:bg-[#D6AD60]/10 dark:text-[#D6AD60]'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60]" />
          {eyebrow}
        </span>
      )}

      <h2
        className={`font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-[#F8FAFC]' : 'text-[#101B35] dark:text-[#F8FAFC]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#E9EEF5]/85' : 'text-[#202938]/80 dark:text-[#E9EEF5]/80'
          }`}
        >
          {subtitle}
        </p>
      )}

      <div
        className={`mt-5 flex items-center gap-2 ${align === 'left' ? '' : 'justify-center'}`}
        aria-hidden="true"
      >
        <span className="h-[2px] w-10 rounded-full bg-[#3457D5]" />
        <span className="h-2 w-2 rotate-45 bg-[#D6AD60]" />
        <span className="h-[2px] w-10 rounded-full bg-[#D6AD60]/70" />
      </div>
    </motion.div>
  )
}
