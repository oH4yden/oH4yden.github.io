interface MediaDetails {
  id: string
  title: string
  description?: string
  date?: string
  caption?: string
  dimensions?: { width: number; height: number }
}

export type MediaEntry = MediaDetails & { file: string } & (
  | { type: 'photo'; alt: string }
  | { type: 'video'; posterFile?: string }
)

export type MediaItem = MediaDetails & { src: string } & (
  | { type: 'photo'; alt: string }
  | { type: 'video'; poster?: string }
)

export function resolveMedia(entries: readonly MediaEntry[], findAsset: (file: string) => string | undefined): MediaItem[] {
  return entries.flatMap<MediaItem>(entry => {
    const src = findAsset(entry.file)
    if (!src) return []

    const { id, title, date, description, caption, dimensions, type } = entry
    const details = { id, title, date, description, caption, dimensions, src }
    if (type === 'photo') return [{ ...details, type, alt: entry.alt }]
    return [{ ...details, type, poster: entry.posterFile ? findAsset(entry.posterFile) : undefined }]
  })
}
