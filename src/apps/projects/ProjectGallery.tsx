import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ZoomIn } from 'lucide-react'
import type { ProjectImage } from '../../content/projectTypes'

export function ProjectGallery({ images, emptyMessage }: {
  images: readonly ProjectImage[]
  emptyMessage?: string
}) {
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  if (!images.length) {
    return emptyMessage ? <p className="project-gallery-empty">{emptyMessage}</p> : null
  }

  const activeImage = activeIndex === null ? undefined : images[activeIndex]

  function openImage(index: number, button: HTMLButtonElement) {
    opener.current = button
    setActiveIndex(index)
    dialog.current?.showModal()
  }

  function closeImage() {
    setActiveIndex(null)
    opener.current?.focus({ preventScroll: true })
    opener.current = null
  }

  function moveImage(step: number) {
    setActiveIndex(index => ((index ?? 0) + step + images.length) % images.length)
  }

  function handleViewerKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (images.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    moveImage(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return <>
    <ul className="project-gallery" role="list">
      {images.map((image, index) => <li key={image.src}>
        <figure>
          <button className="project-gallery-thumbnail" type="button" aria-haspopup="dialog"
            aria-label={`View image: ${image.caption}`} onClick={event => openImage(index, event.currentTarget)}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            <ZoomIn className="project-gallery-zoom" size={16} aria-hidden="true" />
          </button>
          <figcaption>{image.caption}</figcaption>
        </figure>
      </li>)}
    </ul>

    <dialog className="project-gallery-viewer" ref={dialog} aria-labelledby={titleId}
      onClose={closeImage} onKeyDown={handleViewerKey}>
      <div className="project-gallery-toolbar">
        <h2 id={titleId}>Project images</h2>
        <button className="glass-button" type="button" onClick={() => dialog.current?.close()}>Close</button>
      </div>
      {activeImage && activeIndex !== null && <figure>
        <img className="project-gallery-full-image" src={activeImage.src} alt={activeImage.alt} />
        <figcaption className="project-gallery-caption" aria-live="polite" aria-atomic="true">
          <span>{activeImage.caption}</span>
          {images.length > 1 && <span>{activeIndex + 1} of {images.length}</span>}
        </figcaption>
      </figure>}
      {images.length > 1 && <div className="project-gallery-navigation">
        <button className="glass-button" type="button" onClick={() => moveImage(-1)}>Previous image</button>
        <button className="glass-button" type="button" onClick={() => moveImage(1)}>Next image</button>
      </div>}
    </dialog>
  </>
}
