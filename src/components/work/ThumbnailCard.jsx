/**
 * ThumbnailCard — one card per thumbnail image
 *
 * Premium design:
 * - 16:9 image fills the card
 * - Hover: lift + amber glow ring + image parallax-zoom
 * - Overlay: smooth gradient fade revealing "View ↗" pill
 * - Bottom bar: channel name (left) + "01" number (right, yellow mono)
 * - Lazy-load with fade-in on load
 * - Stagger scroll-reveal via Framer whileInView
 * - GPU-only transitions (transform + opacity)
 */

import { memo, useRef, useCallback, useEffect, useState }  from 'react'
import { motion }                       from 'framer-motion'

const FALLBACK_IMAGE = '/src/assets/hero.png'

const ThumbnailCard = memo(({ thumb, onClick, revealDelay = 0 }) => {
  const numStr = String(thumb.numInCategory).padStart(2, '0')
  const imgRef = useRef(null)
  const [imageSrc, setImageSrc] = useState(thumb.src || FALLBACK_IMAGE)
  const [hasErrored, setHasErrored] = useState(false)

  /* Subtle image parallax on mouse move */
  const onMouseMove = useCallback(e => {
    const card = e.currentTarget
    const img  = imgRef.current
    if (!img) return
    const { left, top, width, height } = card.getBoundingClientRect()
    const x = ((e.clientX - left) / width  - 0.5) * 8
    const y = ((e.clientY - top)  / height - 0.5) * 8
    img.style.transform = `scale(1.08) translate(${x}px, ${y}px) translateZ(0)`
  }, [])

  const onMouseLeave = useCallback(e => {
    const img = imgRef.current
    if (img) img.style.transform = 'scale(1) translate(0,0) translateZ(0)'
  }, [])

  useEffect(() => {
    setImageSrc(thumb.src || FALLBACK_IMAGE)
    setHasErrored(false)
  }, [thumb.src])

  const handleImageError = useCallback(() => {
    if (!hasErrored && imageSrc !== FALLBACK_IMAGE) {
      setHasErrored(true)
      setImageSrc(FALLBACK_IMAGE)
    }
  }, [hasErrored, imageSrc])

  return (
    <motion.article
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      tabIndex={0}
      role="button"
      aria-label={`${thumb.category} thumbnail ${numStr}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-36px' }}
      transition={{ duration: 0.5, delay: revealDelay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.96 }}
      className="tc-card"
      style={{
        borderRadius:  '14px',
        overflow:      'hidden',
        cursor:        'pointer',
        background:    '#11141C',
        border:        '1px solid rgba(255,255,255,0.07)',
        outline:       'none',
        position:      'relative',
        display:       'flex',
        flexDirection: 'column',
        willChange:    'transform',
      }}
    >
      {/* ── Image ───────────────────────────────────────────────── */}
      <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#0d1020' }}>
        <img
          ref={imgRef}
          src={imageSrc}
          alt={`${thumb.category} thumbnail ${numStr}`}
          loading="lazy"
          draggable="false"
          onError={handleImageError}
          onLoad={e => { e.target.style.opacity = '1' }}
          style={{
            width:      '100%', height:    '100%',
            objectFit:  'cover', display:  'block',
            opacity:    0,
            transition: 'opacity 0.4s ease, transform 0.45s cubic-bezier(.22,1,.36,1)',
            willChange: 'transform',
          }}
        />

        {/* Type badge — top left */}
        <div className="tc-type-badge">
          {thumb.type}
        </div>

        {/* Hover overlay */}
        <div className="tc-overlay">
          <span className="tc-pill">View ↗</span>
        </div>

        {/* Skill fan — reveals the 3 crafts behind every thumbnail */}
        <div className="tc-skills" aria-hidden="true">
          <span className="tc-skill tc-skill-1">🎨 Graphic Design</span>
          <span className="tc-skill tc-skill-2">🎬 Video Editing</span>
          <span className="tc-skill tc-skill-3">🖱️ Thumbnail Artist</span>
        </div>

        {/* Bottom glow */}
        <div className="tc-glow" />
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────── */}
      <div
        className="tc-footer"
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '10px 13px',
          gap:            '8px',
          background:     '#11141C',
          borderTop:      '1px solid rgba(255,255,255,0.06)',
          transition:     'background 0.22s ease',
          flexShrink:     0,
        }}
      >
        <span style={{
          fontFamily:    '"Syne", sans-serif',
          fontWeight:    800,
          fontSize:      'clamp(12px, 1.1vw, 14px)',
          letterSpacing: '-0.02em',
          color:         'rgba(245,245,247,0.9)',
          lineHeight:    1.2,
          overflow:      'hidden',
          textOverflow:  'ellipsis',
          whiteSpace:    'nowrap',
          flex:          1,
          minWidth:      0,
        }}>
          {thumb.category}
        </span>

        <span style={{
          fontFamily:    '"Space Mono", monospace',
          fontWeight:    700,
          fontSize:      '12px',
          color:         '#FFD400',
          letterSpacing: '0.04em',
          flexShrink:    0,
          lineHeight:    1,
          opacity:       0.9,
        }}
          className="tc-num"
        >
          {numStr}
        </span>
      </div>
    </motion.article>
  )
})

ThumbnailCard.displayName = 'ThumbnailCard'
export default ThumbnailCard
