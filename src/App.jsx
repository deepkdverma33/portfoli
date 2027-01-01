import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './context/ToastContext'
import LoadingScreen from './components/LoadingScreen'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Philosophy from './components/Philosophy'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#3457D5] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F8FAFC] focus:shadow-xl"
          >
            Skip to main content
          </a>

          <LoadingScreen isVisible={isLoading} />
          <ScrollProgress />

          <div className="min-h-screen bg-[#F8FAFC] text-[#101B35] transition-colors duration-300 dark:bg-[#101B35] dark:text-[#F8FAFC]">
            <Navbar />
            <main id="main-content">
              <Hero />
              <About />
              <Experience />
              <Education />
              <Skills />
              <Achievements />
              <Philosophy />
              <Contact />
            </main>
            <Footer />
          </div>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
