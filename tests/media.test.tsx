import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { resolveMedia, type MediaEntry } from '../src/content/media'
import { MediaGallery } from '../src/ui/MediaGallery'

const entries = [
  { id: 'photo', type: 'photo', file: 'photo.webp', title: 'Photo', alt: 'A neutral photograph for testing', caption: 'Photo caption', date: '2026-01-15', dimensions: { width: 800, height: 600 } },
  { id: 'video', type: 'video', file: 'clip.mp4', posterFile: 'poster.webp', title: 'Clip', description: 'Video description', dimensions: { width: 480, height: 854 } },
] as const satisfies readonly MediaEntry[]

describe('Personal media', () => {
  it('keeps the configured order while omitting entries whose files are absent', () => {
    const files: Record<string, string> = { 'clip.mp4': './assets/clip.mp4' }
    const media = resolveMedia(entries, file => files[file])

    expect(media).toEqual([expect.objectContaining({ id: 'video', src: './assets/clip.mp4', poster: undefined })])
  })

  it('shows photo metadata and a video poster without rendering a video or its URL before selection', () => {
    const files: Record<string, string> = {
      'photo.webp': './assets/photo.webp', 'clip.mp4': './assets/clip.mp4', 'poster.webp': './assets/poster.webp',
    }
    const markup = renderToStaticMarkup(<MediaGallery title="Highlights" items={resolveMedia(entries, file => files[file])} />)

    expect(markup).toContain('alt="A neutral photograph for testing"')
    expect(markup).toContain('<time dateTime="2026-01-15">2026-01-15</time>')
    expect(markup).toContain('Photo caption')
    expect(markup).toContain('Video description')
    expect(markup).toContain('src="./assets/poster.webp"')
    expect(markup).toContain('aria-label="Watch Clip"')
    expect(markup).not.toContain('<video')
    expect(markup).not.toContain('clip.mp4')
  })

  it('offers a text action when a video has no poster', () => {
    const markup = renderToStaticMarkup(<MediaGallery title="Highlights" items={resolveMedia(entries,
      file => file === 'clip.mp4' ? './assets/clip.mp4' : undefined)} />)

    expect(markup).toContain('Watch video')
    expect(markup).not.toContain('<img')
    expect(markup).not.toContain('<video')
  })

  it('places portrait and landscape thumbnails in separate rows and reserves their original proportions', () => {
    const markup = renderToStaticMarkup(<MediaGallery title="Highlights" items={resolveMedia(entries, file => `./${file}`)} />)
    const rows = [...markup.matchAll(/<ul[^>]*data-orientation="([^"]+)"[^>]*>(.*?)<\/ul>/g)]

    expect(rows.map(([, orientation]) => orientation)).toEqual(['landscape', 'portrait'])
    expect(rows[0][2]).toContain('aria-label="Enlarge Photo"')
    expect(rows[0][2]).toContain('width="800" height="600"')
    expect(rows[1][2]).toContain('aria-label="Watch Clip"')
    expect(rows[1][2]).toContain('width="480" height="854"')
  })

  it('hides the section completely when media is unavailable', () => {
    const markup = renderToStaticMarkup(<MediaGallery title="Highlights" items={[]} />)
    expect(markup).toBe('')
  })
})
