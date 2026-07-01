/**
 * LibraryPage — the Thumbnail Library (route: /library).
 *
 * Pills bar — "All" + the 10 named sub-categories — gives direct access
 * to any section without going through a card first.
 *
 * Two views, toggled in place (URL stays at /library):
 *
 *  1. OVERVIEW ("All" pill, default) — lightweight tiles, one per
 *     category: title, description, total thumbnail count and a
 *     "View Project" CTA. No preview thumbnails here — just a clean
 *     directory. Clicking a tile (or its CTA) opens that exact
 *     category. `pf-list` / `PortfolioCard`.
 *
 *  2. CATEGORY DETAIL (any named pill, or via "View Project") — shows
 *     EVERY channel that belongs to that category, and for each
 *     channel, ALL of its thumbnails in paired rows (image, image,
 *     brief), via `CategoryChannelRows`. No "View Project" button here.
 *
 * Fully data-driven: categories come from THUMBNAIL_CATEGORIES,
 * channels + images come from channelsMeta.js / channels.js — adding
 * either never touches this file.
 */

import { useState, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PortfolioCard         from '@components/library/PortfolioCard'
import CategoryChannelRows   from '@components/library/CategoryChannelRows'
import ThumbnailLightbox     from '@components/work/ThumbnailLightbox'
import { useDriveLibrary } from '@contexts/DriveLibraryContext'
import { THUMBNAIL_CATEGORIES } from '@constants'

const Pill = ({ label, active, onClick, count }) => (
  <button type="button" onClick={onClick} className={`lib-pill${active ? ' active' : ''}`}>
    {label}
    {typeof count === 'number' && <span className="lib-pill-count">{count}</span>}
  </button>
)

export default function LibraryPage() {
  const [activeCatId, setActiveCatId] = useState(null) // null = "All" overview
  const [lbState, setLbState]         = useState(null)
  const { channels: CHANNELS, thumbnails: ALL_THUMBNAILS } = useDriveLibrary()

  const channelsWithData = useMemo(() => CHANNELS.filter(ch => ch.images.length > 0), [CHANNELS])

  const countFor = useCallback(
    catId => channelsWithData
      .filter(ch => ch.portfolioCategory === catId)
      .reduce((sum, ch) => sum + ch.images.length, 0),
    [channelsWithData]
  )

  const previewFor = useCallback(
    catId => channelsWithData
      .filter(ch => ch.portfolioCategory === catId)
      .flatMap(ch => ch.images)
      .slice(0, 2),
    [channelsWithData]
  )

  /* ── Overview data: one card per category, 2 fetched preview images ── */
  const categoryEntries = useMemo(() => {
    return THUMBNAIL_CATEGORIES
      .map(cat => ({ category: cat, count: countFor(cat.id), previewImages: previewFor(cat.id) }))
      .filter(entry => entry.count > 0)
  }, [countFor, previewFor])

  const activeCategory = useMemo(
    () => THUMBNAIL_CATEGORIES.find(c => c.id === activeCatId) || null,
    [activeCatId]
  )

  const activeChannels = useMemo(
    () => activeCatId ? channelsWithData.filter(ch => ch.portfolioCategory === activeCatId) : [],
    [activeCatId, channelsWithData]
  )

  const openCategory   = useCallback(catId => setActiveCatId(catId), [])
  const backToOverview = useCallback(() => setActiveCatId(null), [])

  const handleImageClick = useCallback((channel, startIndex = 0) => {
    const thumbs = ALL_THUMBNAILS.filter(t => t.categoryId === channel.id)
    setLbState({ thumbnails: thumbs, index: startIndex })
  }, [ALL_THUMBNAILS])

  return (
    <main className="lib-page">
      <div aria-hidden="true" className="lib-glow" />

      <div className="lib-wrap">

        {/* ── Slim top bar — back link, no headline ──────────────────── */}
        <div className="lib-topbar">
          <Link to="/#work" className="ch-back">
            <span aria-hidden="true">←</span> Back to Work
          </Link>
          <span className="lib-topbar-count font-mono">
            {ALL_THUMBNAILS.length} thumbnails
          </span>
        </div>

        {/* ── Category pills — All + every named sub-category ─────────── */}
        <div className="filter-row" style={{ marginBottom: 'clamp(20px,3vw,30px)' }}>
          <Pill
            label="All"
            active={activeCatId === null}
            onClick={backToOverview}
            count={channelsWithData.reduce((sum, ch) => sum + ch.images.length, 0)}
          />
          {THUMBNAIL_CATEGORIES.map(cat => (
            <Pill
              key={cat.id}
              label={cat.label}
              active={activeCatId === cat.id}
              onClick={() => openCategory(cat.id)}
              count={countFor(cat.id)}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!activeCategory ? (
            /* ── OVERVIEW: category tiles ────────────────────────────── */
            <motion.div
              key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {categoryEntries.length > 0 ? (
                <div className="pf-list">
                  {categoryEntries.map(({ category, count, previewImages }) => (
                    <PortfolioCard
                      key={category.id}
                      category={category}
                      count={count}
                      previewImages={previewImages}
                      onView={openCategory}
                    />
                  ))}
                </div>
              ) : (
                <p className="lib-empty">No projects yet</p>
              )}
            </motion.div>
          ) : (
            /* ── CATEGORY DETAIL: every thumbnail, in pairs ──────────── */
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="lib-cat-head">
                <h2 className="lib-cat-title font-display">{activeCategory.label}</h2>
                {activeCategory.description && (
                  <p className="lib-cat-desc">{activeCategory.description}</p>
                )}
              </div>

              {activeChannels.length > 0 ? (
                <div className="pf-list">
                  {activeChannels.map((ch, i) => (
                    <CategoryChannelRows
                      key={ch.id}
                      channel={ch}
                      revealDelay={Math.min(i, 4) * 0.04}
                      onImageClick={handleImageClick}
                    />
                  ))}
                </div>
              ) : (
                <p className="lib-empty">No projects in this category yet</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <ThumbnailLightbox
        thumbnails={lbState?.thumbnails ?? []}
        startIndex={lbState?.index ?? 0}
        isOpen={Boolean(lbState)}
        onClose={() => setLbState(null)}
      />
    </main>
  )
}
