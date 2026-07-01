/**
 * driveApi.js — talks to Google Drive (public API key, no backend).
 *
 * Walks: ROOT_FOLDER_ID -> one subfolder per real YouTube channel -> images.
 * Each subfolder is routed into one of the 10 portfolio categories via
 * driveChannelMap.js, then merged with channelsMeta.js so the final
 * output is IDENTICAL in shape to the old local-file channels.js:
 *
 *   [{ id, name, type, ytChannel, portfolioCategory, brief, images: [url, ...] }]
 *
 * SETUP (one-time):
 * 1. console.cloud.google.com -> create/select a project
 * 2. Enable "Google Drive API" (APIs & Services > Library)
 * 3. Create an API key (APIs & Services > Credentials)
 * 4. Restrict it: HTTP referrers -> stupidesigner.com (all paths),
 *    localhost (any port, for dev)
 *    API restriction -> Google Drive API only
 * 5. Add to .env (gitignored):
 *      VITE_GOOGLE_DRIVE_API_KEY=your_key_here
 * 6. Folder must stay shared "Anyone with the link — Viewer" (root already is).
 */

import META from './channelsMeta.js'
import DRIVE_CHANNEL_MAP from './driveChannelMap.js'

const API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY
const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3/files'

export const ROOT_FOLDER_ID = '1JGqUXDNKH_UF3W63_gcTiJ-9CDq3A6qb'

/* Normalise a folder/channel name for forgiving lookups against the map
   (case + extra-space insensitive, since Drive folder names get retyped). */
const normaliseName = (name) => name.trim().toLowerCase().replace(/\s+/g, ' ')

const CHANNEL_MAP_NORMALISED = Object.fromEntries(
  Object.entries(DRIVE_CHANNEL_MAP).map(([name, categoryId]) => [
    normaliseName(name),
    categoryId,
  ])
)

function resolveCategory(driveFolderName) {
  return CHANNEL_MAP_NORMALISED[normaliseName(driveFolderName)] || null
}

export function isFolder(file) {
  return file.mimeType === 'application/vnd.google-apps.folder'
}

export function isImage(file) {
  return file.mimeType?.startsWith('image/')
}

/**
 * Build a working image URL from the file's Google-provided thumbnailLink.
 * thumbnailLink always arrives as something like ".../d/xxx=s220" — we just
 * swap the size suffix for a bigger one. This is far more reliable than
 * guessing a lh3.googleusercontent.com URL from the file id alone, since
 * thumbnailLink is only ever returned when Google has already confirmed
 * the file is viewable.
 */
export function getDriveImageUrl(file, width = 1400) {
  if (file.thumbnailLink) {
    return file.thumbnailLink.replace(/=s\d+$/, `=s${width}`)
  }
  // Fallback if Google didn't return a thumbnailLink for some reason.
  return `https://lh3.googleusercontent.com/d/${file.id}=w${width}`
}

/** List every direct child (file or folder) of a Drive folder, paginated. */
async function listChildren(folderId) {
  if (!API_KEY) {
    throw new Error('Missing VITE_GOOGLE_DRIVE_API_KEY — add it to your .env file.')
  }

  const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`)
  const fields = encodeURIComponent('nextPageToken, files(id,name,mimeType,thumbnailLink)')

  let files = []
  let pageToken = ''

  do {
    const url =
      `${DRIVE_API_BASE}?q=${q}&fields=${fields}&key=${API_KEY}` +
      `&pageSize=1000&orderBy=name` +
      (pageToken ? `&pageToken=${pageToken}` : '')

    const res = await fetch(url)
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err?.error?.message || `Google Drive API error (${res.status})`)
    }
    const data = await res.json()
    files = files.concat(data.files || [])
    pageToken = data.nextPageToken || ''
  } while (pageToken)

  return files
}

/**
 * Fetches every channel folder under root, routes each into its mapped
 * portfolio category, and returns CHANNELS in the same shape the old
 * local-file channels.js produced. Folders not present in
 * driveChannelMap.js are skipped (so adding a new client channel needs
 * one line in driveChannelMap.js, nothing else).
 */
export async function fetchChannels(rootFolderId = ROOT_FOLDER_ID) {
  const driveFolders = (await listChildren(rootFolderId)).filter(isFolder)

  const imagesByCategory = {}

  await Promise.all(
    driveFolders.map(async (folder) => {
      const categoryId = resolveCategory(folder.name)
      if (!categoryId) return // unmapped Drive folder — ignored on purpose

      const children = await listChildren(folder.id)
      const images = children.filter(isImage).map((f) => getDriveImageUrl(f, 1400))

      if (!imagesByCategory[categoryId]) imagesByCategory[categoryId] = []
      imagesByCategory[categoryId].push(...images)
    })
  )

  return META
    .map((meta) => ({
      ...meta,
      portfolioCategory: meta.portfolioCategory ?? null,
      images: imagesByCategory[meta.id] || [],
    }))
    .filter((ch) => ch.images.length > 0)
}
