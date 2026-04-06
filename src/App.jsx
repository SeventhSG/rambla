import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DailyMenu from './components/DailyMenu'
import MenuHighlights from './components/MenuHighlights'
import Footer from './components/Footer'
import FAB from './components/FAB'
import MenuPDFModal from './components/MenuPDFModal'

export default function App() {
  const { i18n } = useTranslation()
  const [pdfOpen, setPdfOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-slate-bg text-white font-body">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={i18n.language}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          <Hero />
          <DailyMenu />
          <MenuHighlights onMenuPDF={() => setPdfOpen(true)} />
        </motion.main>
      </AnimatePresence>
      <Footer onMenuPDF={() => setPdfOpen(true)} />
      <FAB />
      <MenuPDFModal open={pdfOpen} onClose={() => setPdfOpen(false)} />
    </div>
  )
}
