import { useLayoutEffect, useRef } from 'react'
import { appList, type AppId } from '../apps/registry'
import { useDesktopArea } from '../hooks/useDesktopArea'
import { activeWindow, useWindows } from '../state/windows'
import { AppIcon } from '../ui/AppIcon'
import { WindowManager } from '../windows/WindowManager'
import { Dock } from './Dock'
import { MenuBar } from './MenuBar'

export function Desktop() {
  const { ref, area, mobile } = useDesktopArea()
  const initialized = useRef(false)
  const id = useWindows(state => activeWindow(state.windows))
  const home = () => {
    useWindows.getState().showDesktop()
    if (mobile) requestAnimationFrame(() => document.getElementById('shortcut-welcome')?.focus())
  }
  const dismiss = (id: AppId, action: 'close' | 'minimize') => {
    useWindows.getState()[action](id)
    requestAnimationFrame(() => {
      const next = activeWindow(useWindows.getState().windows)
      const target = mobile ? (next ? `window-${next}` : `shortcut-${id}`) : `dock-${id}`
      document.getElementById(target)?.focus()
    })
  }
  const open = (id: AppId) => {
    useWindows.getState().open(id, area)
    requestAnimationFrame(() => document.getElementById(`window-${id}`)?.focus())
  }
  useLayoutEffect(() => {
    if (area.width && area.height && !initialized.current) {
      initialized.current = true
      useWindows.getState().open('welcome', area)
    }
  }, [area])

  return <main className="desktop">
    <MenuBar open={open} home={home} maximize={() => id && useWindows.getState().maximize(id)} hasActive={Boolean(id)} />
    <nav className="shortcuts" aria-label="Desktop applications" inert={mobile && Boolean(id)}>
      {appList.map(app => <button key={app.id} id={`shortcut-${app.id}`} data-shortcut={Boolean(app.shortcut)}
        onClick={() => open(app.id)}><AppIcon app={app} size={23} /><span>{app.name}</span></button>)}
    </nav>
    <div className="workspace" ref={ref}>
      {area.width > 0 && area.height > 0 && <WindowManager area={area} mobile={mobile} open={open} home={home} dismiss={dismiss} />}
    </div>
    <Dock open={open} />
  </main>
}
