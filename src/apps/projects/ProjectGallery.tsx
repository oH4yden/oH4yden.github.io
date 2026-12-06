import { useRef } from 'react'
import { ZoomIn } from 'lucide-react'
import type { ProjectImage } from '../../content/projectTypes'
import { PhotoLightbox, type PhotoLightboxHandle } from '../../ui/PhotoLightbox'

export function ProjectGallery({ images, emptyMessage }: {
  images: readonly ProjectImage[]
  emptyMessage?: string
}) {
  const lightbox = useRef<PhotoLightboxHandle>(null)

  if (!images.length) {
    return emptyMessage ? <p className="project-gallery-empty">{emptyMessage}</p> : null
  }

  return <>
    <ul className="project-gallery" role="list">
      {images.map((image, index) => <li key={image.src}>
        <figure>
          <button className="project-gallery-thumbnail" type="button" aria-haspopup="dialog"
            aria-label={`View image: ${image.caption}`} onClick={event => lightbox.current?.open(index, event.currentTarget)}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            <ZoomIn className="project-gallery-zoom" size={16} aria-hidden="true" />
          </button>
          <figcaption>{image.caption}</figcaption>
        </figure>
      </li>)}
    </ul>

    <PhotoLightbox ref={lightbox} images={images} title="Project images" />
  </>
}
