import { useEffect, useRef, useState } from 'react'
import { Orbit, ChevronDown } from 'lucide-react'
import { appList, type AppId } from '../apps/registry'
import { useClock } from '../hooks/useClock'

interface Props {
  open: (id: AppId) => void
  home: () => void
  maximize: () => void
  hasActive: boolean
}

export function MenuBar({ open, home, maximize, hasActive }: Props) {
  const [selected, setSelected] = useState('')
  const nav = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const now = useClock()
  const menus = {
    File: [{ title: 'Open Welcome', run: () => open('welcome') }],
    View: [{ title: 'Show desktop', run: home }, { title: 'Toggle maximise', run: maximize, disabled: !hasActive }],
    Go: appList.map(app => ({ title: app.name, run: () => open(app.id) })),
    Help: [{ title: 'HaydenOS introduction', run: () => open('welcome') }],
  }
  useEffect(() => {
    if (!selected) return
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setSelected('')
    }
    window.addEventListener('pointerdown', dismiss)
    return () => window.removeEventListener('pointerdown', dismiss)
  }, [selected])

  return <header className="system-bar">
    <button className="brand" onClick={home} aria-label="HaydenOS home"><Orbit size={20} /> HaydenOS</button>
    <nav aria-label="System actions" ref={nav} onKeyDown={event => {
      if (event.key === 'Escape' && selected) { setSelected(''); trigger.current?.focus() }
    }}>
      {Object.entries(menus).map(([name, actions]) => <div className="system-menu" key={name}>
        <button aria-expanded={selected === name} onClick={event => {
          trigger.current = event.currentTarget
          setSelected(selected === name ? '' : name)
        }}>{name}<ChevronDown size={10} /></button>
        {selected === name && <div className="menu-panel">
          {actions.map(action => <button key={action.title} disabled={'disabled' in action && action.disabled}
            onClick={() => { setSelected(''); trigger.current?.focus(); action.run() }}>{action.title}</button>)}
        </div>}
      </div>)}
    </nav>
    <time dateTime={now.toISOString()}>
      <span>{now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
      {now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
    </time>
  </header>
}
