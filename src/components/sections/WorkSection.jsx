/**
 * WorkSection — homepage "Our Work".
 *
 * Top-level tabs: All | Thumbnails | Video | Decks
 *
 * ALL tab contains two subsections, in order:
 *   1. Videos       — video cards (or coming-soon placeholder)
 *   2. Thumbnails   — a small preview grid + "View Thumbnail Library" CTA
 *
 * THUMBNAILS tab — clicking it does NOT render anything in-page, it
 * navigates straight to the dedicated Thumbnail Library at /library.
 *
 * VIDEO / DECKS tabs — their own grids, or a coming-soon placeholder
 * until items exist in data/videos.js or data/decks.js.
 */

import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDriveLibrary } from '@contexts/DriveLibraryContext'
import VIDEOS              from '@data/videos'
import DECKS                from '@data/decks'
import { FILTER_CATEGORIES } from '@constants'

/* ── Pill (tab) ──────────────────────────────────────────────────────── */
const Pill = ({ label, active, onClick, as: As = 'button', to }) => {
  const shared = {
    className: `work-pill${active ? ' active' : ''}`,
  }
  if (As === Link) {
    return <Link to={to} {...shared}>{label}</Link>
  }
  return <button type="button" onClick={onClick} {...shared}>{label}</button>
}

/* ── Coming-soon placeholder ────────────────────────────────────────── */
const ComingSoon = ({ label }) => (
  <div className="lib-empty">{label} — Coming soon</div>
)

/* ── Media grid (videos / decks) ─────────────────────────────────────── */
const MediaGrid = ({ items }) => (
  <div className="tc-grid">
    {items.map(item => (
      <div key={item.id} className="lib-media-card">
        {item.thumbnail && <img src={item.thumbnail} alt={item.title} loading="lazy" />}
      </div>
    ))}
  </div>
)

/* ── WorkSection ───────────────────────────────────────────────────────── */
export default function WorkSection() {
  const [mainTab, setMainTab] = useState('all')
  const { channels: CHANNELS, thumbnails: ALL_THUMBNAILS } = useDriveLibrary()

  const channelsWithData = useMemo(() => CHANNELS.filter(ch => ch.images.length > 0), [CHANNELS])

  return (
    <section id="work" style={{
      position: 'relative', overflow: 'hidden',
      padding: 'clamp(60px,9vw,104px) 0 clamp(64px,9vw,108px)',
      background: 'linear-gradient(135deg,#0a0e18 0%,#0c1120 55%,#0a1520 100%)',
    }}>
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-20%', right: '-15%',
        width: '65vw', height: '65vw', pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center,rgba(15,120,100,0.18) 0%,rgba(10,80,80,0.1) 35%,transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', transform: 'translateZ(0)',
      }} />

      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 clamp(16px,4vw,32px)', position: 'relative', zIndex: 1 }}>

        <motion.div
          className="work-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22,1,0.36,1] }}
        >
          <h2 className="font-display work-heading">Our Work</h2>
          <p className="work-subtitle" style={{ fontFamily: '"Inter",sans-serif', lineHeight: 1.65, color: 'rgba(245,245,247,0.52)', margin: 0 }}>
            {ALL_THUMBNAILS.length} thumbnails across {channelsWithData.length} channels — browse by style or explore every project.
          </p>
        </motion.div>

        {/* ── Top-level tabs ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22,1,0.36,1] }}
          className="filter-row"
          style={{ marginBottom: 'clamp(24px,3.5vw,36px)' }}
        >
          {FILTER_CATEGORIES.map(cat => (
            cat.id === 'thumbnails'
              ? <Pill key={cat.id} as={Link} to="/library" label={cat.label} active={false} />
              : <Pill key={cat.id} label={cat.label} active={mainTab === cat.id} onClick={() => setMainTab(cat.id)} />
          ))}
        </motion.div>

        {/* ══════════════ ALL TAB ══════════════ */}
        {mainTab === 'all' && (
          <motion.div key="all" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            {VIDEOS.length > 0 || DECKS.length > 0 ? (
              <MediaGrid items={[...VIDEOS, ...DECKS]} />
            ) : (
              <ComingSoon label="Work" />
            )}
          </motion.div>
        )}

        {/* ══════════════ VIDEO TAB ══════════════ */}
        {mainTab === 'video' && (VIDEOS.length > 0 ? <MediaGrid items={VIDEOS} /> : <ComingSoon label="Video" />)}

        {/* ══════════════ DECKS TAB ══════════════ */}
        {mainTab === 'decks' && (DECKS.length > 0 ? <MediaGrid items={DECKS} /> : <ComingSoon label="Decks" />)}

      </div>
    </section>
  )
}
