import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight, ArrowDown } from 'lucide-react'

const FADE_UP = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const { t } = useTranslation()
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.65, 0.85])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        {/*
          PRODUCTION NOTE:
          Replace this div with a <video> tag for the grill/sangria hero video.
          Example:
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src="/assets/hero-reel.mp4" type="video/mp4" />
            </video>
        */}
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=85&fit=crop&crop=center')`,
          }}
          role="img"
          aria-label="Rambla Bar & Grill restaurant ambiance"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: overlayOpacity }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-bg/80 via-slate-bg/60 to-slate-bg/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-bg/70 via-transparent to-slate-bg/40" />
      </motion.div>

      {/* Decorative Red Line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-red-brand/60 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        style={{ y: contentY }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            className="section-label mb-6"
            {...FADE_UP(0.1)}
          >
            {t('hero.eyebrow')}
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight mb-6"
            {...FADE_UP(0.25)}
          >
            <span className="block">{t('hero.line1')}</span>
            <span className="block text-gold-brand italic">{t('hero.line2')}</span>
          </motion.h1>

          {/* Gold Divider */}
          <motion.div
            className="w-16 h-px bg-gold-brand mb-6"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
            aria-hidden="true"
          />

          {/* Subtitle */}
          <motion.p
            className="font-body text-base md:text-lg text-white/70 max-w-xl leading-relaxed mb-10 text-balance"
            {...FADE_UP(0.4)}
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4"
            {...FADE_UP(0.55)}
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleScroll('#contact') }}
              className="btn-primary"
              aria-label={t('hero.cta')}
            >
              {t('hero.cta')}
              <ChevronRight size={14} />
            </a>
            <a
              href="#highlights"
              onClick={(e) => { e.preventDefault(); handleScroll('#highlights') }}
              className="btn-outline"
            >
              {t('hero.ctaSecondary')}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        onClick={() => handleScroll('#daily-menu')}
        aria-label={t('hero.scroll')}
      >
        <span className="font-body text-xs tracking-[0.25em] uppercase text-white/40 group-hover:text-white/60 transition-colors duration-150">
          {t('hero.scroll')}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-gold-brand" />
        </motion.div>
      </motion.button>

      {/* Ambient corner glow */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-red-brand/8 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-0 w-80 h-80 bg-gold-brand/6 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}
