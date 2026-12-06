import { useState } from 'react'
import type { HobbyCover } from '../../content/life'

export function CoverPhoto({ cover, className, eager = false }: { cover: HobbyCover; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null

  return <img className={className} src={cover.src} alt={cover.alt} style={{ objectPosition: cover.position }}
    decoding="async" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}
