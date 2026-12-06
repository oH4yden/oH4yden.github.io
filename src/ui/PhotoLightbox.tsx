import { useId, useImperativeHandle, useRef, useState, type KeyboardEvent, type Ref } from 'react'

export type LightboxPhoto = {
  src: string
  alt: string
  title?: string
  caption?: string
  description?: string
  date?: string
}

export interface PhotoLightboxHandle {
  open: (index: number, trigger: HTMLButtonElement) => void
}

function LightboxImage({ src, alt }: Pick<LightboxPhoto, 'src' | 'alt'>) {
  const [unavailable, setUnavailable] = useState(!src)

  if (unavailable) {
    return <div className="project-gallery-full-image project-gallery-image-missing" role="img"
      aria-label={alt ? `${alt}. Image unavailable` : 'Image unavailable'}>Image unavailable</div>
  }

  return <img className="project-gallery-full-image" src={src} alt={alt} onError={() => setUnavailable(true)} />
}

export function PhotoLightbox({ ref, images, title }: {
  ref: Ref<PhotoLightboxHandle>
  images: readonly LightboxPhoto[]
  title: string
}) {
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activeImage = activeIndex === null ? undefined : images[activeIndex]
  const hasDetails = activeImage && (activeImage.title || activeImage.description || activeImage.date)
  const hasMultipleImages = images.length > 1

  useImperativeHandle(ref, () => ({
    open(index, trigger) {
      if (!images[index] || !dialog.current) return
      opener.current = trigger
      setActiveIndex(index)
      dialog.current.showModal()
    },
  }), [images])

  function closeImage() {
    if (dialog.current?.open) return
    setActiveIndex(null)
    opener.current?.focus({ preventScroll: true })
    opener.current = null
  }

  function moveImage(step: number) {
    setActiveIndex(index => index === null ? null : (index + step + images.length) % images.length)
  }

  function handleViewerKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (!hasMultipleImages || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    moveImage(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return <dialog className="project-gallery-viewer" ref={dialog} aria-labelledby={titleId}
    onClose={closeImage} onKeyDown={handleViewerKey}>
    <div className="project-gallery-toolbar">
      <h2 id={titleId}>{title}</h2>
      <button className="glass-button" type="button" onClick={() => dialog.current?.close()}>Close</button>
    </div>
    {activeImage && activeIndex !== null && <figure>
      <LightboxImage key={activeImage.src} src={activeImage.src} alt={activeImage.alt} />
      {(hasDetails || activeImage.caption || hasMultipleImages) &&
        <figcaption className="project-gallery-caption" aria-live="polite" aria-atomic="true">
          {hasDetails ? <div className="project-gallery-details">
            {activeImage.title && <strong>{activeImage.title}</strong>}
            {activeImage.date && <p>{activeImage.date}</p>}
            {activeImage.caption && <p>{activeImage.caption}</p>}
            {activeImage.description && <p>{activeImage.description}</p>}
          </div> : activeImage.caption && <span>{activeImage.caption}</span>}
          {hasMultipleImages && <span>{activeIndex + 1} of {images.length}</span>}
        </figcaption>}
    </figure>}
    {hasMultipleImages && <div className="project-gallery-navigation">
      <button className="glass-button" type="button" onClick={() => moveImage(-1)}>Previous image</button>
      <button className="glass-button" type="button" onClick={() => moveImage(1)}>Next image</button>
    </div>}
  </dialog>
}
