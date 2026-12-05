import { Rnd } from 'react-rnd'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { Minus, Square, X, Copy, ChevronLeft } from 'lucide-react'
import { apps, type AppId, type OpenApp } from '../apps/registry'
import { activeWindow, useWindows, type AppWindow } from '../state/windows'
import { AppIcon } from '../ui/AppIcon'
import { fit, type Area } from './geometry'

interface Props {
  area: Area
  mobile: boolean
  reducedMotion: boolean
  open: OpenApp
  home: () => void
  dismiss: (id: AppId, action: 'close' | 'minimize') => void
}

export function WindowManager({ area, mobile, open, home, dismiss, reducedMotion }: Props) {
  const windows = useWindows(state => state.windows)
  const active = activeWindow(windows)
  return <AnimatePresence>{windows.map((entry, index) => entry.minimized || (mobile && entry.id !== active) ? null :
    <WindowFrame key={entry.id} entry={entry} area={area} mobile={mobile} open={open} reducedMotion={reducedMotion}
      home={home} dismiss={dismiss} active={entry.id === active} order={index + 1} />)}</AnimatePresence>
}

function WindowFrame({ entry, active, order, area, mobile, open, home, dismiss, reducedMotion }: Props & {
  entry: AppWindow; active: boolean; order: number
}) {
  const { id, maximized } = entry
  const app = apps[id]
  const focus = useWindows(state => state.focus)
  const maximize = useWindows(state => state.maximize)
  const move = useWindows(state => state.move)
  const exiting = !useIsPresent()
  const fixed = mobile || maximized
  const rect = fixed ? { x: 0, y: 0, ...area } : fit(entry.rect, area)

  const body = <motion.section className="window glass-surface" data-active={active} role="region" aria-label={app.name}
    id={`window-${id}`} tabIndex={-1} inert={exiting}
    initial={reducedMotion ? false : { opacity: 0, y: 9, scale: .987 }} animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: .982 }}
    transition={{ duration: reducedMotion ? 0 : exiting ? .15 : .24, ease: [.2, .8, .2, 1] }}
    onPointerDown={() => focus(id)} onFocusCapture={() => focus(id)}>
    <header className="titlebar">
      {mobile ? <button className="home-button" onClick={home}><ChevronLeft size={18} /> Home</button> :
        <div className="window-controls">
          <button className="close" aria-label={`Close ${app.name}`} title="Close" onClick={() => dismiss(id, 'close')}><X /></button>
          <button className="minimize" aria-label={`Minimise ${app.name}`} title="Minimise" onClick={() => dismiss(id, 'minimize')}><Minus /></button>
          <button className="maximize" aria-label={`${maximized ? 'Restore' : 'Maximise'} ${app.name}`} title={maximized ? 'Restore' : 'Maximise'} onClick={() => maximize(id)}>{maximized ? <Copy /> : <Square />}</button>
        </div>}
      {mobile && <button className="mobile-close" aria-label={`Close ${app.name}`} onClick={() => dismiss(id, 'close')}><X size={17} /></button>}
      <span className="window-name"><AppIcon app={app} size={17} />{app.name}</span>
    </header>
    <div className="window-body focus-visible:outline-2 focus-visible:-outline-offset-2" tabIndex={0}>
      <app.component app={app} window={entry} mobile={mobile} open={open} />
    </div>
  </motion.section>

  if (mobile) return <div className="mobile-window" data-exiting={exiting}>{body}</div>
  return <Rnd className="window-frame" bounds="parent" style={{ zIndex: exiting ? 0 : order, pointerEvents: exiting ? 'none' : undefined }}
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
