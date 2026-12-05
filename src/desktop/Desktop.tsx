import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { appList, type AppId, type OpenApp } from '../apps/registry'
import { useDesktopArea } from '../hooks/useDesktopArea'
import { useSystemMotion } from '../hooks/useSystemMotion'
import { usePreferences } from '../state/preferences'
import { activeWindow, useWindows } from '../state/windows'
import { cosmicGlass } from '../theme/themes'
import { AppIcon } from '../ui/AppIcon'
import { WindowManager } from '../windows/WindowManager'
import { Dock } from './Dock'
import { DesktopWidgets } from './DesktopWidgets'
import { MenuBar } from './MenuBar'
import { Startup, startupDuration } from './Startup'
import { getSessionStorage, markStartupHandled, shouldPlayStartup } from './startupSession'

export function Desktop() {
  const { ref, area, mobile } = useDesktopArea()
  const initialized = useRef(false)
  const id = useWindows(state => activeWindow(state.windows))
  const motion = usePreferences(state => state.motion)
  const systemReducedMotion = useSystemMotion()
  const reducedMotion = systemReducedMotion || motion.reduced
  const [startupPending, setStartupPending] = useState(() =>
    shouldPlayStartup(motion.startup, reducedMotion, getSessionStorage()))
  const focusWelcome = useRef(startupPending)
  const showStartup = startupPending && !reducedMotion
  const finishStartup = useCallback(() => setStartupPending(false), [])

  useEffect(() => { markStartupHandled(getSessionStorage()) }, [])
  useEffect(() => {
    if (!startupPending) return
    const timer = window.setTimeout(finishStartup, reducedMotion ? 0 : startupDuration)
    return () => window.clearTimeout(timer)
  }, [startupPending, reducedMotion, finishStartup])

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
  const open: OpenApp = (id, options) => {
    useWindows.getState().open(id, area, options)
    requestAnimationFrame(() => document.getElementById(`window-${id}`)?.focus())
  }
  useLayoutEffect(() => {
    if (area.width && area.height && !showStartup && !initialized.current) {
      initialized.current = true
      useWindows.getState().open('welcome', area)
      if (focusWelcome.current) requestAnimationFrame(() => document.getElementById('window-welcome')?.focus())
    }
  }, [area, showStartup])

  return <div className="desktop" data-theme={cosmicGlass.id} data-mobile={mobile} data-reduced-motion={reducedMotion}
    data-background-motion={motion.background && !reducedMotion}>
    <main className="desktop-scene" inert={showStartup}>
      <MenuBar open={open} home={home} maximize={() => id && useWindows.getState().maximize(id)} hasActive={Boolean(id)} />
      <nav className="shortcuts" aria-label="Desktop applications" inert={mobile && Boolean(id)}>
        {appList.map(app => <button key={app.id} id={`shortcut-${app.id}`} data-shortcut={Boolean(app.shortcut)}
          onClick={() => open(app.id)}><AppIcon app={app} size={46} /><span>{app.name}</span></button>)}
      </nav>
      <DesktopWidgets />
      <div className="workspace" ref={ref}>
        {area.width > 0 && area.height > 0 && <WindowManager area={area} mobile={mobile} open={open} home={home}
          dismiss={dismiss} reducedMotion={reducedMotion} />}
      </div>
      <Dock open={open} />
    </main>
    {showStartup && <Startup finish={finishStartup} />}
  </div>
}
