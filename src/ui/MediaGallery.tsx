import { Play, ZoomIn } from 'lucide-react'
import { useIsPresent } from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import type { MediaItem } from '../content/media'
import { PhotoLightbox, type PhotoLightboxHandle } from './PhotoLightbox'

type Photo = Extract<MediaItem, { type: 'photo' }>
type Video = Extract<MediaItem, { type: 'video' }>

function MediaNotes({ item }: { item: MediaItem }) {
  return <>
    {item.date && <time dateTime={item.date}>{item.date}</time>}
    {item.description && <p>{item.description}</p>}
    {item.caption && <p>{item.caption}</p>}
  </>
}

function MediaThumbnail({ item, open }: { item: MediaItem; open: (button: HTMLButtonElement) => void }) {
  const [imageFailed, setImageFailed] = useState(false)
  const photo = item.type === 'photo'
  const preview = imageFailed ? undefined : photo ? item.src : item.poster
  const Icon = photo ? ZoomIn : Play

  return <figure className="media-item">
    {photo && !preview ? <p className="media-unavailable">Photo unavailable.</p> :
      <button className="media-thumbnail" type="button" aria-label={`${photo ? 'Enlarge' : 'Watch'} ${item.title}`}
        aria-haspopup={photo ? 'dialog' : undefined} onClick={event => open(event.currentTarget)}>
        {preview && <img src={preview} alt={photo ? item.alt : ''} loading="lazy" decoding="async"
          width={item.dimensions?.width} height={item.dimensions?.height} onError={() => setImageFailed(true)} />}
        <span className="media-thumbnail-action"><Icon size={14} aria-hidden="true" />{!preview && 'Watch video'}</span>
      </button>}
    <figcaption className="media-notes">
      <h3>{item.title}</h3>
      <MediaNotes item={item} />
    </figcaption>
  </figure>
}

function VideoPlayer({ item, active, close, video }: {
  item: Video
  active: boolean
  close: () => void
  video: RefObject<HTMLVideoElement | null>
}) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const present = useIsPresent()
  const headingId = useId()
  const heading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    heading.current?.focus()
    const player = video.current
    return () => player?.pause()
  }, [video])

  useLayoutEffect(() => {
    if (!active || !present) video.current?.pause()
  }, [active, present, video])

  return <div className="media-player" role="region" aria-labelledby={headingId}>
    <div className="media-player-header">
      <h3 id={headingId} ref={heading} tabIndex={-1}>{item.title}</h3>
      <button className="media-player-close" type="button" onClick={close}>Close video</button>
    </div>
    {status === 'loading' && <p className="media-notes" role="status">Loading video…</p>}
    {status === 'error' && <p className="media-unavailable" role="alert">This video couldn’t load.</p>}
    <video ref={video} src={item.src} poster={item.poster} controls playsInline preload="metadata"
      aria-label={item.title} hidden={status === 'error'} onLoadedMetadata={() => setStatus('ready')}
      onError={() => setStatus('error')} />
    <div className="media-notes"><MediaNotes item={item} /></div>
  </div>
}

export function MediaGallery({ title, items, active = true }: {
  title: string
  items: readonly MediaItem[]
  active?: boolean
}) {
  const headingId = useId()
  const lightbox = useRef<PhotoLightboxHandle>(null)
  const video = useRef<HTMLVideoElement>(null)
  const videoOpener = useRef<HTMLButtonElement>(null)
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)
  if (!items.length) return null

  const photos = items.filter((item): item is Photo => item.type === 'photo')
  const groups: Record<'landscape' | 'portrait', MediaItem[]> = { landscape: [], portrait: [] }
  for (const item of items) {
    const { dimensions } = item
    const orientation = dimensions && dimensions.height > dimensions.width ? 'portrait' : 'landscape'
    groups[orientation].push(item)
  }

  function openItem(item: MediaItem, button: HTMLButtonElement) {
    if (item.type === 'photo') {
      setActiveVideo(null)
      lightbox.current?.open(photos.indexOf(item), button)
    } else {
      videoOpener.current = button
      // Attach the player before the thumbnail's user activation ends.
      flushSync(() => setActiveVideo(item))
      const player = video.current
      if (activeVideo?.id === item.id) player?.focus()
      void player?.play().catch(() => {
        // Keep the native controls available if the browser rejects playback.
      })
    }
  }

  function closeVideo() {
    setActiveVideo(null)
    videoOpener.current?.focus()
    videoOpener.current = null
  }

  return <section className="media-gallery" aria-labelledby={headingId}>
    <h2 id={headingId}>{title}</h2>
    {activeVideo && <VideoPlayer key={activeVideo.id} item={activeVideo} active={active} close={closeVideo} video={video} />}
    {Object.entries(groups).map(([orientation, group]) => group.length > 0 &&
      <ul className="media-grid" key={orientation} data-orientation={orientation} role="list">
        {group.map(item => <li key={item.id}>
          <MediaThumbnail item={item} open={button => openItem(item, button)} />
        </li>)}
      </ul>)}
    {photos.length > 0 && <PhotoLightbox ref={lightbox} images={photos} title={title} />}
  </section>
}
