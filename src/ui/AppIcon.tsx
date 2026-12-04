import type { AppDefinition } from '../apps/registry'

export function AppIcon({ app, size = 22 }: { app: AppDefinition; size?: number }) {
  return <span className="app-icon" data-tone={app.tone}><app.icon size={size} strokeWidth={1.8} aria-hidden="true" /></span>
}
