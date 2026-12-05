import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { CircleUserRound, Compass, GraduationCap, Heart } from 'lucide-react'
import { useWindows } from '../../state/windows'
import type { AppProps } from '../registry'
import { Education, Interests, Journey, Overview } from './views'

const sections = [
  { id: 'overview', label: 'Overview', icon: CircleUserRound, view: Overview },
  { id: 'journey', label: 'My Journey', icon: Compass, view: Journey },
  { id: 'education', label: 'Education', icon: GraduationCap, view: Education },
  { id: 'interests', label: 'Interests', icon: Heart, view: Interests },
] as const

export type AboutSectionId = (typeof sections)[number]['id']

export function AboutMe({ window: instance, mobile, open }: AppProps) {
  const section = instance.aboutSection ?? 'overview'
  const select = useWindows(state => state.selectAboutSection)
  const id = useId()
  const layout = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const tabs = useRef<Partial<Record<AboutSectionId, HTMLButtonElement | null>>>({})
  const [narrow, setNarrow] = useState(false)
  const compact = mobile || narrow

  useLayoutEffect(() => {
    const element = layout.current!
    const update = () => setNarrow(element.clientWidth < 650)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => { if (scroll.current) scroll.current.scrollTop = 0 }, [section])

  function moveTab(event: KeyboardEvent, index: number) {
    let next: number
    switch (event.key) {
      case 'Home': next = 0; break
      case 'End': next = sections.length - 1; break
      case compact ? 'ArrowLeft' : 'ArrowUp': next = (index - 1 + sections.length) % sections.length; break
      case compact ? 'ArrowRight' : 'ArrowDown': next = (index + 1) % sections.length; break
      default: return
    }
    event.preventDefault()
    const tab = sections[next].id
    select(tab)
    tabs.current[tab]?.focus()
  }

  return <div className="about-app" data-compact={compact} ref={layout}>
    <div className="about-tabs" role="tablist" aria-label="About Me sections" aria-orientation={compact ? 'horizontal' : 'vertical'}>
      {sections.map(({ id: tab, label, icon: Icon }, index) => <button key={tab} ref={element => { tabs.current[tab] = element }}
        id={`${id}-${tab}-tab`} type="button" role="tab" aria-selected={section === tab} aria-controls={`${id}-${tab}-panel`}
        tabIndex={section === tab ? 0 : -1} onClick={() => select(tab)} onKeyDown={event => moveTab(event, index)}>
        <Icon size={18} aria-hidden="true" />
        <span>{label}</span>
      </button>)}
    </div>
    <div className="about-scroll" ref={scroll}>
      {sections.map(({ id: tab, view: View }) => <section key={tab} className="about-panel" role="tabpanel" id={`${id}-${tab}-panel`}
        aria-labelledby={`${id}-${tab}-tab`} hidden={section !== tab} tabIndex={0}>
        {section === tab && <View open={open} />}
      </section>)}
    </div>
  </div>
}
