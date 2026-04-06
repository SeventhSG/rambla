import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Facebook, ExternalLink, Phone, Mail } from 'lucide-react'
import Logo from './Logo'

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ramblastarazagora/',
    Icon: InstagramIcon,
    lucide: false,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/p/Rambla-Stara-Zagora-100063547992225/',
    Icon: Facebook,
    lucide: true,
  },
]

const WHATSAPP_PHONE = '359899856080'

export default function Footer({ onMenuPDF }) {
  const { t, i18n } = useTranslation()
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  const whatsappMsg = encodeURIComponent(t('fab.message'))

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="bg-slate-card border-t border-slate-border relative overflow-hidden"
      aria-label="Footer"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-red-brand/6 blur-[80px] pointer-events-none" aria-hidden="true" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Column */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5">
              <Logo variant="sign" width={200} height={134} />
            </div>
            <p className="font-body text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              {t('footer.tagline')}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <span className="font-body text-xs tracking-widest uppercase text-white/35 mr-1">
                {t('footer.followUs')}
              </span>
              {SOCIAL_LINKS.map(({ label, href, Icon, lucide }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 border border-slate-border text-white/50 hover:border-gold-brand hover:text-gold-brand transition-all duration-200 cursor-pointer"
                >
                  {lucide ? <Icon size={15} /> : <Icon />}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Location & Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-body text-xs tracking-[0.25em] uppercase text-gold-brand font-500 mb-6">
              {i18n.language === 'bg' ? 'Намерете Ни' : 'Find Us'}
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={16} className="text-red-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-body text-sm text-white/80 leading-snug">{t('footer.address')}</p>
                  <p className="font-body text-sm text-white/55">{t('footer.city')}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="text-red-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-body text-sm text-white/80 leading-snug">{t('footer.hours')}</p>
                  <p className="font-body text-sm text-white/40">{t('footer.sunday')}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-red-brand shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="tel:+359899856080"
                  className="font-body text-sm text-white/80 hover:text-white transition-colors duration-150"
                >
                  {t('footer.phone')}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-red-brand shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="mailto:rambla_stz@abv.bg"
                  className="font-body text-sm text-white/80 hover:text-white transition-colors duration-150"
                >
                  {t('footer.email')}
                </a>
              </li>
            </ul>

            {/* Google Maps Link */}
            <a
              href="https://maps.google.com/?q=ул.+Цар+Иван+Асен+II+64+Стара+Загора+България"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-xs font-500 tracking-widest uppercase text-gold-brand/70 hover:text-gold-brand transition-colors duration-150 cursor-pointer"
              aria-label="Open in Google Maps"
            >
              {i18n.language === 'bg' ? 'Отвори в Карти' : 'Open in Maps'}
              <ExternalLink size={10} />
            </a>
          </motion.div>

          {/* CTA Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-3"
          >
            <h3 className="font-body text-xs tracking-[0.25em] uppercase text-gold-brand font-500 mb-3">
              {i18n.language === 'bg' ? 'Резервации' : 'Reservations'}
            </h3>

            {/* Full Menu PDF */}
            <button
              onClick={onMenuPDF}
              className="inline-flex items-center justify-center gap-2 w-full py-3 border border-gold-brand/40 text-gold-brand text-xs font-500 tracking-widest uppercase hover:bg-gold-brand/10 transition-all duration-150 cursor-pointer"
              aria-label={i18n.language === 'bg' ? 'Отвори пълното меню' : 'Open full menu PDF'}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z"/></svg>
              {i18n.language === 'bg' ? 'Пълно Меню (PDF)' : 'Full Menu (PDF)'}
            </button>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] text-xs font-500 tracking-widest uppercase hover:bg-[#25D366]/25 transition-all duration-150 cursor-pointer"
              aria-label={t('fab.label')}
            >
              <WhatsAppIcon />
              {i18n.language === 'bg' ? 'WhatsApp Резервация' : 'WhatsApp Reserve'}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/30">{t('footer.rights')}</p>
          <p className="font-body text-xs text-white/20">
            ul. "Tsar Ivan Asen II" 64 · Stara Zagora · Bulgaria
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
