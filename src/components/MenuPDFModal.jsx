import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download } from 'lucide-react'

export default function MenuPDFModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-black/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Full Menu PDF"
        >
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 h-14 bg-slate-card border-b border-slate-border shrink-0">
            <span className="font-heading text-base text-white tracking-wide">
              Rambla — Full Menu
            </span>
            <div className="flex items-center gap-2">
              <a
                href="/menu.pdf"
                download="Rambla-Menu.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-500 tracking-widest uppercase text-gold-brand border border-gold-brand/40 hover:bg-gold-brand/10 transition-colors duration-150"
                aria-label="Download menu PDF"
              >
                <Download size={12} />
                Download
              </a>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-9 h-9 text-white/60 hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* PDF iframe */}
          <iframe
            src="/menu.pdf"
            title="Rambla Full Menu"
            className="flex-1 w-full border-0"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
