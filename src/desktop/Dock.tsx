import { appList, type AppId } from '../apps/registry'
import { AppIcon } from '../ui/AppIcon'
import { activeWindow, useWindows } from '../state/windows'

export function Dock({ open }: { open: (id: AppId) => void }) {
  const windows = useWindows(state => state.windows)
  const active = activeWindow(windows)
  return <nav className="dock glass-surface" aria-label="Application dock">
    {appList.map(app => <button key={app.id} className="dock-button" id={`dock-${app.id}`}
      data-open={windows.some(window => window.id === app.id)} data-active={active === app.id}
      aria-label={app.name} aria-current={active === app.id ? 'true' : undefined} onClick={() => open(app.id)}>
      <span className="dock-tooltip" aria-hidden="true">{app.name}</span>
      <AppIcon app={app} />
      <span className="dock-dot" />
    </button>)}
  </nav>
}
