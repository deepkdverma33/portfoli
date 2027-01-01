import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info, X } from 'lucide-react'
import { ToastContext } from './hooks'

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, title = 'Notice') => {
    const id = Date.now()
    setToast({ id, title, message })
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 5000)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-4 right-4 z-50 mx-auto max-w-md rounded-2xl border border-[#D6AD60]/40 bg-[#101B35] p-4 text-[#F8FAFC] shadow-2xl sm:left-auto sm:right-6"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D6AD60]/15 text-[#D6AD60]">
                <Info className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#F8FAFC]">{toast.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#E9EEF5]/85">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Close notification"
                className="rounded-lg p-1 text-[#E9EEF5]/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  )
}
