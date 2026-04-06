import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'
import Logo from './Logo'

const NAV_LINKS = [
  { key: 'nav.menu', href: '#highlights' },
  { key: 'nav.daily', href: '#daily-menu' },
  { key: 'nav.highlights', href: '#highlights' },
  { key: 'nav.contact', href: '#contact' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const lang = i18n.language

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const toggleLang = () => {
    i18n.changeLanguage(lang === 'en' ? 'bg' : 'en')
  }

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(26,26,26,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(58,58,58,0.6)' : '1px solid transparent',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              aria-label="Рамбла Ресторант — Начало"
              className="block cursor-pointer opacity-90 hover:opacity-100 transition-opacity duration-200"
            >
              <Logo variant="inline" width={148} height={52} />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
              {NAV_LINKS.map(({ key, href }) => (
                <a
                  key={key}
                  href={href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                  className="font-body text-sm font-500 tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-150 cursor-pointer"
                >
                  {t(key)}
                </a>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <button
                onClick={toggleLang}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 border border-slate-border rounded-none text-xs font-500 tracking-widest uppercase transition-all duration-150 hover:border-gold-brand hover:text-gold-brand cursor-pointer text-white/60"
                aria-label={`Switch to ${lang === 'en' ? 'Bulgarian' : 'English'}`}
              >
                <span className={lang === 'en' ? 'text-gold-brand' : 'text-white/40'}>EN</span>
                <span className="text-white/20">/</span>
                <span className={lang === 'bg' ? 'text-gold-brand' : 'text-white/40'}>BG</span>
              </button>

              {/* Book CTA */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-red-brand text-white text-xs font-500 tracking-widest uppercase transition-all duration-150 hover:bg-red-hover cursor-pointer"
              >
                {t('nav.book')}
                <ChevronRight size={12} />
              </a>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden flex items-center justify-center w-10 h-10 text-white cursor-pointer"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-slate-card border-l border-slate-border flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-slate-border">
                <Logo variant="inline" width={120} height={42} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-10 h-10 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="flex flex-col px-6 py-8 gap-1 flex-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ key, href }, i) => (
                  <motion.a
                    key={key}
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                    className="flex items-center justify-between py-4 text-sm font-500 tracking-widest uppercase text-white/70 hover:text-white border-b border-slate-border/50 cursor-pointer transition-colors duration-150"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    {t(key)}
                    <ChevronRight size={14} className="text-gold-brand" />
                  </motion.a>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="px-6 pb-8 flex flex-col gap-3">
                <button
                  onClick={toggleLang}
                  className="flex items-center justify-center gap-2 py-3 border border-slate-border text-sm font-500 tracking-widest uppercase text-white/60 hover:border-gold-brand hover:text-gold-brand cursor-pointer transition-all duration-150"
                  aria-label={`Switch language to ${lang === 'en' ? 'Bulgarian' : 'English'}`}
                >
                  <span className={lang === 'en' ? 'text-gold-brand' : ''}>EN</span>
                  <span className="text-white/20">/</span>
                  <span className={lang === 'bg' ? 'text-gold-brand' : ''}>BG</span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="flex items-center justify-center gap-2 py-3.5 bg-red-brand text-white text-sm font-500 tracking-widest uppercase cursor-pointer hover:bg-red-hover transition-colors duration-150"
                >
                  {t('nav.book')}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
