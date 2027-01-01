import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'

export default function LoadingScreen({ isVisible }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0.05 : 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101B35] text-[#F8FAFC]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D6AD60]/45 bg-[#202938]/80 shadow-2xl">
              <span className="font-display text-3xl font-semibold tracking-wider text-[#F8FAFC]">
                {portfolioData.personalInfo.initials}
              </span>
              <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#D6AD60]" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#D6AD60]">
              {portfolioData.personalInfo.tagline}
            </p>
            <div className="mt-5 h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.7, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-[#3457D5] via-[#D6AD60] to-[#3457D5]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
