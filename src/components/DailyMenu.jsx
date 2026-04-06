import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { Instagram, ExternalLink } from 'lucide-react'

/**
 * ─── INSTAGRAM FEED SETUP — LightWidget (free, no limits, no branding) ──
 *
 * 1. Go to https://lightwidget.com → "Sign in with Instagram"
 * 2. Connect @ramblastarazagora
 * 3. Configure layout → click "Get the code"
 * 4. Copy the widget ID from the iframe src — the hash after /widgets/ and before .html
 *    e.g. src="//lightwidget.com/widgets/97058838b58d2c0b1f101ac5d40e3c47.html"
 *                                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ this part
 * 5. Paste it into LIGHTWIDGET_ID below.
 * ──────────────────────────────────────────────────────────────────────────
 */
const LIGHTWIDGET_ID = null
// Example → const LIGHTWIDGET_ID = '97058838b58d2c0b1f101ac5d40e3c47'

/* Skeleton card shimmer */
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-0.5" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="aspect-square"
          style={{
            background:
              'linear-gradient(90deg, #242424 25%, #2e2e2e 50%, #242424 75%)',
            backgroundSize: '200% 100%',
            animation: `shimmer 1.6s ${i * 0.08}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* Live LightWidget feed */
function LightWidgetFeed({ widgetId }) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const src = '//lightwidget.com/widgets/lightwidget.plugin.js'
    if (!document.querySelector(`script[src="${src}"]`)) {
      const s = document.createElement('script')
      s.src = src
      s.async = true
      document.head.appendChild(s)
    }
  }, [])

  return (
    <div className="relative min-h-[320px]">
      {!loaded && <div className="absolute inset-0 z-10"><SkeletonGrid /></div>}
      <iframe
        src={`//lightwidget.com/widgets/${widgetId}.html`}
        scrolling="no"
        allowTransparency="true"
        className={`lightwidget-widget w-full border-0 overflow-hidden transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ display: 'block' }}
        title="Rambla Instagram Feed"
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}

/* Placeholder feed shown in development (no App ID set) */
const PLACEHOLDER_POSTS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=75&fit=crop&crop=center', alt: 'Daily plate' },
  { id: 2, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75&fit=crop&crop=center', alt: 'Grilled dish' },
  { id: 3, src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=75&fit=crop&crop=center', alt: 'Mediterranean lunch' },
  { id: 4, src: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=75&fit=crop&crop=center', alt: 'Seasonal special' },
  { id: 5, src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=75&fit=crop&crop=center', alt: "Chef's creation" },
  { id: 6, src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=75&fit=crop&crop=center', alt: "Today's starter" },
  { id: 7, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=75&fit=crop&crop=center', alt: 'Grill special' },
  { id: 8, src: 'https://images.unsplash.com/photo-1551183053-bf91798d047b?w=400&q=75&fit=crop&crop=center', alt: 'Fresh dessert' },
  { id: 9, src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=75&fit=crop&crop=center', alt: 'Salad of the day' },
  { id: 10, src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=75&fit=crop&crop=center', alt: 'BBQ platter' },
  { id: 11, src: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&q=75&fit=crop&crop=center', alt: 'Paella' },
  { id: 12, src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=75&fit=crop&crop=center', alt: 'Sangria' },
]

function DevPlaceholder() {
  const { t } = useTranslation()

  return (
    <div className="border border-dashed border-slate-border overflow-hidden">
      {/* Dev notice */}
      <div className="bg-slate-elevated border-b border-slate-border px-4 py-2.5 flex items-start gap-2.5">
        <span className="text-gold-brand mt-0.5 shrink-0">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
        </span>
        <p className="font-body text-xs text-white/50 leading-snug">
          <span className="text-gold-brand font-500">Dev: </span>
          Set <code className="text-gold-brand/80 bg-slate-bg px-1 rounded-sm">LIGHTWIDGET_ID</code> in{' '}
          <code className="text-gold-brand/80 bg-slate-bg px-1 rounded-sm">DailyMenu.jsx</code> — get it free at lightwidget.com (no limits, no branding).
        </p>
      </div>

      {/* Mock photo grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-px bg-slate-border">
        {PLACEHOLDER_POSTS.map((post) => (
          <div key={post.id} className="relative aspect-square overflow-hidden group bg-slate-card">
            <img
              src={post.src}
              alt={post.alt}
              loading="lazy"
              width={300}
              height={300}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200 flex items-center justify-center">
              <Instagram size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-5 py-4 bg-slate-card/60">
        <div className="flex items-center gap-2">
          <Instagram size={15} className="text-gold-brand" />
          <span className="font-body text-sm font-500 text-white/65">{t('daily.igHandle')}</span>
        </div>
        <a
          href="https://www.instagram.com/ramblastarazagora/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-500 tracking-widest uppercase text-gold-brand hover:text-gold-pale transition-colors duration-150"
          aria-label={t('daily.igCta')}
        >
          {t('daily.igCta')}
          <ExternalLink size={11} />
        </a>
      </div>
    </div>
  )
}

export default function DailyMenu() {
  const { t } = useTranslation()
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      id="daily-menu"
      ref={sectionRef}
      className="py-24 md:py-32 bg-slate-bg relative overflow-hidden"
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(233,180,76,.3) 40px,rgba(233,180,76,.3) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(233,180,76,.3) 40px,rgba(233,180,76,.3) 41px)`,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label">{t('daily.eyebrow')}</p>
          <h2 className="section-title text-4xl md:text-5xl mb-4">{t('daily.title')}</h2>
          <div className="gold-divider" />
          <p className="font-body text-white/55 text-base max-w-xl leading-relaxed">
            {t('daily.subtitle')}
          </p>
        </motion.div>

        {/* Feed */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {LIGHTWIDGET_ID ? (
            <LightWidgetFeed widgetId={LIGHTWIDGET_ID} />
          ) : (
            <DevPlaceholder />
          )}
        </motion.div>
      </div>
    </section>
  )
}
