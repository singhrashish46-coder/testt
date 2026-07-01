/**
 * PortfolioCard — one CATEGORY card in the Thumbnail Library "All" view.
 *
 * LEFT  — exactly 2 thumbnails (the first two images belonging to the
 *         category, fetched across its channels in order), fixed 16:9
 *         ratio, equal height, side by side. No slider, no collage.
 * RIGHT — category title, short description, total thumbnail count and
 *         a "View Project" CTA. Clicking the card (or the CTA) opens
 *         that exact category's full page (every thumbnail, paired rows).
 *
 * Fully data-driven — driven entirely by THUMBNAIL_CATEGORIES +
 * channelsMeta.js + the thumbnail folders.
 */

import { memo } from 'react'
import { motion } from 'framer-motion'

const FALLBACK_IMAGE = '/src/assets/hero.png'

const PortfolioCard = memo(({ category, previewImages, count, onView }) => {
  const previews = previewImages.slice(0, 2)
  const single   = previews.length < 2
  const open     = () => onView(category.id)

  return (
    <motion.article
      onClick={open}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() } }}
      tabIndex={0}
      role="button"
      aria-label={`${category.label} — open category, ${count} thumbnail${count !== 1 ? 's' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.992 }}
      className="pf-card"
    >
      {/* ── LEFT: exactly 2 thumbnails ──────────────────────────────── */}
      <div className={`pf-imgs${single ? ' single' : ''}`}>
        {previews.map((src, i) => (
          <div className="pf-img" key={i}>
            <img
              src={src || FALLBACK_IMAGE}
              alt={`${category.label} thumbnail ${i + 1}`}
              loading="lazy"
              draggable="false"
              onError={e => { e.currentTarget.src = FALLBACK_IMAGE }}
              onLoad={e => { e.currentTarget.style.opacity = '1' }}
            />
          </div>
        ))}
      </div>

      {/* ── RIGHT: brief panel ──────────────────────────────────────── */}
      <div className="pf-panel">
        <h3 className="pf-title font-display">{category.label}</h3>

        {category.description && <p className="pf-desc">{category.description}</p>}

        <div className="pf-foot">
          <span className="pf-count font-mono">
            {count} thumbnail{count !== 1 ? 's' : ''}
          </span>
          <motion.button
            type="button"
            className="pf-cta"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.95 }}
            onClick={e => { e.stopPropagation(); onView(category.id) }}
          >
            View Project <span aria-hidden="true">→</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
})

PortfolioCard.displayName = 'PortfolioCard'
export default PortfolioCard
