export const capitalise = str =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : ''

export const isValidYtUrl = url =>
  url && (url.includes('youtube.com') || url.includes('youtu.be'))

export const ctrLabel = (value, type) => {
  if (!value) return type === 'before' ? 'CTR before' : 'CTR after'
  if (value.includes('+') || value.includes('%')) {
    return type === 'before' ? 'CTR before' : 'CTR after'
  }
  return type === 'before' ? 'Before' : 'After'
}
