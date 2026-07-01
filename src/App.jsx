import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AppProvider }  from '@contexts/AppContext'
import { DriveLibraryProvider } from '@contexts/DriveLibraryContext'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientBg from '@components/background/AmbientBg'
import Navbar    from '@components/layout/Navbar'
import Footer    from '@components/layout/Footer'
import HomePage  from '@pages/HomePage'
import LibraryPage from '@pages/LibraryPage'

/* ── Scroll-progress bar (JS, cross-browser) ─────────────────────────── */
const ScrollBar = () => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      el.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%'
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <div ref={ref} aria-hidden="true" style={{
      position:'fixed', top:0, left:0, height:'2px', width:'0%',
      background:'linear-gradient(90deg,#F5C20A,#1FD1B5)',
      zIndex:9999, pointerEvents:'none', willChange:'width',
    }}/>
  )
}

/* ── Page transition wrapper ─────────────────────────────────────────── */
const PageWrapper = ({ children }) => {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{    opacity: 0, y: -4 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

const App = () => (
  <BrowserRouter>
    <AppProvider>
      <DriveLibraryProvider>
        <ScrollBar />
        <AmbientBg />
        <Navbar />
        <PageWrapper>
          <Routes>
            <Route path="/library" element={<LibraryPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </PageWrapper>
        <Footer />
      </DriveLibraryProvider>
    </AppProvider>
  </BrowserRouter>
)

export default App
