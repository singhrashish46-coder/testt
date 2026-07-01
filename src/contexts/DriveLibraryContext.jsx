/**
 * DriveLibraryContext — fetches CHANNELS + ALL_THUMBNAILS live from
 * Google Drive once, at app load, and shares it via context so both
 * WorkSection (homepage) and LibraryPage (/library) read the same data
 * without each re-fetching independently.
 *
 * This REPLACES the old static `import CHANNELS from '@data/channels'`
 * and `import ALL_THUMBNAILS from '@data/thumbnails'` — those local-file
 * scanners are no longer used. Everything else (filtering, categories,
 * lightbox, counts) works exactly as before, since the data shape is
 * unchanged.
 */

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { fetchChannels } from '@data/driveApi'
import buildThumbnails from '@data/buildThumbnails'

const DriveLibraryContext = createContext(null)

const CACHE_KEY = 'drive-library-cache-v1'
const CACHE_TTL_MS = 1000 * 60 * 15 // 15 minutes

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const { channels, timestamp } = JSON.parse(raw)
    if (Date.now() - timestamp > CACHE_TTL_MS) return null
    return channels
  } catch {
    return null
  }
}

function writeCache(channels) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ channels, timestamp: Date.now() }))
  } catch {
    // storage full/unavailable — not fatal, just skip caching
  }
}

export function DriveLibraryProvider({ children }) {
  const cachedRaw = readCache()
  const cached = cachedRaw && cachedRaw.some((c) => c.images.length > 0) ? cachedRaw : null

  const [channels, setChannels]     = useState(cached || [])
  const [thumbnails, setThumbnails] = useState(cached ? buildThumbnails(cached) : [])
  const [loading, setLoading]       = useState(!cached)
  const [error, setError]           = useState(null)
  const [reloadKey, setReloadKey]   = useState(0)

  useEffect(() => {
    // Cached data is already showing instantly (set in useState above) —
    // skip the network round-trip entirely unless the cache is stale or
    // this is an explicit refetch() call.
    if (reloadKey === 0 && cached) return

    let cancelled = false
    setLoading(true)
    setError(null)

    fetchChannels()
      .then((ch) => {
        if (cancelled) return
        const totalImages = ch.reduce((n, c) => n + c.images.length, 0)
        console.log(`[DriveLibrary] fetched ${ch.length} categories, ${totalImages} images total`)

        setChannels(ch)
        setThumbnails(buildThumbnails(ch))

        // Only cache a real, non-empty result. Caching a 0-image result
        // (e.g. a transient Drive hiccup) would keep showing "no images"
        // for the full cache window even after the real problem clears.
        if (totalImages > 0) writeCache(ch)
      })
      .catch((err) => {
        if (!cancelled) {
          const message = err.message || 'Failed to load gallery from Drive'
          console.error('[DriveLibrary] fetch failed:', message)
          setError(message)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  return (
    <DriveLibraryContext.Provider value={{ channels, thumbnails, loading, error, refetch }}>
      {children}
    </DriveLibraryContext.Provider>
  )
}

export function useDriveLibrary() {
  const ctx = useContext(DriveLibraryContext)
  if (!ctx) throw new Error('useDriveLibrary must be used inside DriveLibraryProvider')
  return ctx
}

export default DriveLibraryContext
