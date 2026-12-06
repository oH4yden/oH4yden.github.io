import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { hobbies, type HobbyId } from '../../content/life'
import { useWindows } from '../../state/windows'
import type { AppProps } from '../registry'
import { CoverPhoto } from './CoverPhoto'
import { FitnessPage } from './FitnessPage'

function LifeScroll({ children, scrollTop, onScroll }: {
  children: ReactNode
  scrollTop: number
  onScroll: (scrollTop: number) => void
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const initialScroll = useRef(scrollTop)

  useLayoutEffect(() => {
    if (viewport.current) viewport.current.scrollTop = initialScroll.current
  }, [])

  return <div className="life-scroll" role="region" aria-label="My Life content" tabIndex={0} ref={viewport}
    onScroll={event => {
      const top = event.currentTarget.scrollTop
      if (top !== scrollTop) onScroll(top)
    }}>
    {children}
  </div>
}

export function MyLife({ window, mobile, open }: AppProps) {
  const hobby = hobbies.find(item => item.id === window.life?.hobbyId)
  const updateLife = useWindows(state => state.updateLife)
  const heading = useRef<HTMLHeadingElement>(null)
  const shouldFocusHeading = useRef(false)
  const group = useId()

  useLayoutEffect(() => {
    if (!shouldFocusHeading.current) return
    shouldFocusHeading.current = false
    heading.current?.focus({ preventScroll: true })
  }, [hobby])

  function selectHobby(hobbyId?: HobbyId) {
    shouldFocusHeading.current = true
    updateLife({ hobbyId, scrollTop: 0 })
  }

  return <LifeScroll key={hobby?.id ?? 'overview'} scrollTop={window.life?.scrollTop ?? 0}
    onScroll={scrollTop => updateLife({ scrollTop })}>
    <div className="life-app" data-mobile={mobile}>
      {hobby ? <article className="life-detail" data-hobby={hobby.id}>
        <button type="button" className="life-back" onClick={() => selectHobby()}>
          <ChevronLeft size={18} aria-hidden="true" /> Back to My Life
        </button>
        {hobby.id === 'fitness' ? <FitnessPage name={hobby.name} heading={heading} /> : <div className="life-detail-body">
          <header className="life-intro">
            <h1 ref={heading} tabIndex={-1}>{hobby.name}</h1>
            <p>{hobby.overview.description}</p>
          </header>
          {hobby.overview.cover && <CoverPhoto className="life-detail-photo" cover={hobby.overview.cover} eager />}
        </div>}
      </article> : <>
        <header className="life-intro">
          <h1 ref={heading} tabIndex={-1}>Life outside of code.</h1>
          <p>The things I enjoy, the memories I've made and the goals I'm working towards.</p>
        </header>
        <ul className="life-hobbies" aria-label="Hobbies" role="list">
          {hobbies.map(({ id, name, summary, overview }) => <li key={id}>
            <button type="button" className="life-panel" data-hobby={id} onClick={() => selectHobby(id)}
              aria-labelledby={`${group}-${id}-title`} aria-describedby={`${group}-${id}-description`}>
              {overview.cover && <CoverPhoto className="life-panel-photo" cover={overview.cover} />}
              <span className="life-panel-copy">
                <span className="life-panel-text">
                  <span className="life-panel-title" id={`${group}-${id}-title`}>{name}</span>
                  <span className="life-panel-summary" id={`${group}-${id}-description`}>{summary}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </span>
            </button>
          </li>)}
        </ul>
        <button type="button" className="life-gallery" onClick={() => open('gallery')}>
          <span className="life-panel-text">
            <span className="life-panel-title">Photo albums</span>
            <span className="life-panel-summary">Browse my memories in Gallery.</span>
          </span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </>}
    </div>
  </LifeScroll>
}
