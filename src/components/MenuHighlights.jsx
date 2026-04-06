import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Flame, Wine, UtensilsCrossed, Star, Award, Sparkles } from 'lucide-react'
import { menuItems, MENU_CATEGORIES, formatPrice } from '../data/menu'

const CATEGORY_ICONS = {
  tapas: UtensilsCrossed,
  grill: Flame,
  bar: Wine,
}

const TAG_ICONS = {
  chefs: Star,
  signature: Award,
  special: Sparkles,
}

function PriceTag({ bgn }) {
  const { eur, bgn: bgnFormatted } = formatPrice(bgn)
  return (
    <div className="flex flex-col items-end shrink-0 mt-0.5 gap-0.5">
      <span className="font-body text-gold-brand font-600 text-base tabular-nums leading-none">
        €{eur}
      </span>
      <span className="font-body text-white/40 text-xs tabular-nums leading-none">
        {bgnFormatted} лв.
      </span>
    </div>
  )
}

function TagBadge({ tag }) {
  const { t } = useTranslation()
  if (!tag) return null
  const Icon = TAG_ICONS[tag] || Star
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-500 tracking-[0.15em] uppercase bg-gold-brand/15 text-gold-brand border border-gold-brand/30">
      <Icon size={9} />
      {t(`highlights.tag.${tag}`)}
    </span>
  )
}

function MenuCard({ item, index }) {
  const { t } = useTranslation()
  const [imgLoaded, setImgLoaded] = useState(false)
  const isWide = item.span === 'wide'

  return (
    <motion.article
      className={`group relative overflow-hidden bg-slate-card border border-slate-border cursor-pointer
        ${isWide ? 'md:col-span-2' : 'col-span-1'}
      `}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
      role="article"
      aria-label={t(`${item.translationKey}.name`)}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${isWide ? 'aspect-[16/7]' : 'aspect-[4/3]'}`}>
        {!imgLoaded && (
          <div
            className="absolute inset-0 bg-slate-elevated animate-pulse"
            aria-hidden="true"
            style={{
              background: 'linear-gradient(90deg, #242424 25%, #2e2e2e 50%, #242424 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.8s infinite',
            }}
          />
        )}
        <img
          src={item.image}
          alt={t(`${item.translationKey}.name`)}
          loading="lazy"
          width={isWide ? 800 : 400}
          height={isWide ? 350 : 300}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
        />
        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-bg/90 via-slate-bg/20 to-transparent" />

        {/* Tag */}
        {item.tag && (
          <div className="absolute top-3 left-3">
            <TagBadge tag={item.tag} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-heading text-xl text-white group-hover:text-gold-pale transition-colors duration-200 leading-tight">
            {t(`${item.translationKey}.name`)}
          </h3>
          <PriceTag bgn={item.priceBGN} />
        </div>
        <p className="font-body text-sm text-white/55 leading-relaxed">
          {t(`${item.translationKey}.desc`)}
        </p>
      </div>

      {/* Hover border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" aria-hidden="true" />
    </motion.article>
  )
}

export default function MenuHighlights({ onMenuPDF }) {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('tapas')
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  const items = menuItems[activeCategory] || []

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="py-24 md:py-32 bg-slate-bg relative"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-brand/50 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label">{t('highlights.eyebrow')}</p>
          <h2 className="section-title text-4xl md:text-5xl mb-4">
            {t('highlights.title')}
          </h2>
          <div className="gold-divider" />
          <p className="font-body text-white/55 text-base max-w-xl leading-relaxed">
            {t('highlights.subtitle')}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat]
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${cat}`}
                onClick={() => setActiveCategory(cat)}
                className={`relative flex items-center gap-2 px-5 py-2.5 text-sm font-500 tracking-widest uppercase transition-all duration-200 cursor-pointer min-h-[44px]
                  ${isActive
                    ? 'bg-red-brand text-white'
                    : 'border border-slate-border text-white/55 hover:border-gold-brand/50 hover:text-white/80'
                  }`}
              >
                <Icon size={13} />
                {t(`highlights.${cat}`)}
                {isActive && (
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-brand"
                    layoutId="tab-indicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </motion.div>

        {/* Items Grid */}
        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-label={t(`highlights.${activeCategory}`)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="contents"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {items.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Full Menu CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <button onClick={onMenuPDF} className="btn-outline">
            {t('footer.links.menu')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}
