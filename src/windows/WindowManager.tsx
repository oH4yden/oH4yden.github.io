import { Rnd } from 'react-rnd'
import { motion } from 'motion/react'
import { Minus, Square, X, Copy, ChevronLeft } from 'lucide-react'
import { apps, type AppId } from '../apps/registry'
import { activeWindow, useWindows, type AppWindow } from '../state/windows'
import { fit, type Area } from './geometry'

interface Props {
  area: Area
  mobile: boolean
  open: (id: AppId) => void
  home: () => void
  dismiss: (id: AppId, action: 'close' | 'minimize') => void
}

export function WindowManager({ area, mobile, open, home, dismiss }: Props) {
  const windows = useWindows(state => state.windows)
  const active = activeWindow(windows)
  return windows.map((entry, index) => entry.minimized || (mobile && entry.id !== active) ? null :
    <WindowFrame key={entry.id} entry={entry} area={area} mobile={mobile} open={open}
      home={home} dismiss={dismiss} active={entry.id === active} order={index + 1} />)
}

function WindowFrame({ entry, active, order, area, mobile, open, home, dismiss }: Props & {
  entry: AppWindow; active: boolean; order: number
}) {
  const { id, maximized } = entry
  const app = apps[id]
  const focus = useWindows(state => state.focus)
  const maximize = useWindows(state => state.maximize)
  const move = useWindows(state => state.move)
  const fixed = mobile || maximized
  const rect = fixed ? { x: 0, y: 0, ...area } : fit(entry.rect, area)

  const body = <motion.section className="window" data-active={active} role="region" aria-label={app.name} id={`window-${id}`} tabIndex={-1}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .18 }}
    onPointerDown={() => focus(id)} onFocusCapture={() => focus(id)}>
    <header className="titlebar">
      {mobile ? <button className="home-button" onClick={home}><ChevronLeft size={18} /> Home</button> :
        <div className="window-controls">
          <button className="close" aria-label={`Close ${app.name}`} title="Close" onClick={() => dismiss(id, 'close')}><X /></button>
          <button className="minimize" aria-label={`Minimise ${app.name}`} title="Minimise" onClick={() => dismiss(id, 'minimize')}><Minus /></button>
          <button className="maximize" aria-label={`${maximized ? 'Restore' : 'Maximise'} ${app.name}`} title={maximized ? 'Restore' : 'Maximise'} onClick={() => maximize(id)}>{maximized ? <Copy /> : <Square />}</button>
        </div>}
      {mobile && <button className="mobile-close" aria-label={`Close ${app.name}`} onClick={() => dismiss(id, 'close')}><X size={17} /></button>}
      <span className="window-name"><app.icon size={14} /> {app.name}</span>
    </header>
    <div className="window-body focus-visible:outline-2 focus-visible:-outline-offset-2" tabIndex={0}><app.component app={app} open={open} /></div>
  </motion.section>

  if (mobile) return <div className="mobile-window">{body}</div>
  return <Rnd className="window-frame" bounds="parent" style={{ zIndex: order }}
    size={{ width: rect.width, height: rect.height }} position={{ x: rect.x, y: rect.y }}
    minWidth={Math.min(area.width, app.minWidth)} minHeight={Math.min(area.height, app.minHeight)}
    disableDragging={fixed} enableResizing={!fixed} dragHandleClassName="titlebar" cancel="button"
    onDragStart={() => focus(id)} onResizeStart={() => { focus(id) }}
    onDragStop={(_, data) => move(id, fit({ ...rect, x: data.x, y: data.y }, area))}
    onResizeStop={(_, __, element, ___, position) => {
      move(id, fit({ ...position, width: element.offsetWidth, height: element.offsetHeight }, area))
    }}>
    {body}
  </Rnd>
}
