import type { Ref } from 'react'
import { fitness } from '../../content/fitness'
import { activeWindow, useWindows } from '../../state/windows'
import { MediaGallery } from '../../ui/MediaGallery'
import { CoverPhoto } from './CoverPhoto'

export function FitnessPage({ name, heading }: { name: string; heading: Ref<HTMLHeadingElement> }) {
  const visible = useWindows(state => activeWindow(state.windows) === 'life')

  return <>
    <header className="fitness-overview">
      <div className="life-intro">
        <h1 ref={heading} tabIndex={-1}>{name}</h1>
        <p className="fitness-introduction">{fitness.introduction}</p>
      </div>
      {fitness.cover && <CoverPhoto className="fitness-cover" cover={fitness.cover} eager />}
    </header>
    <MediaGallery title="Gym highlights" items={fitness.media} active={visible} />
  </>
}
