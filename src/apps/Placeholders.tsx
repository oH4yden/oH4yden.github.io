import { AppIcon } from '../ui/AppIcon'
import type { AppProps } from './registry'

export function Placeholder({ app }: AppProps) {
  return <div className="placeholder">
    <AppIcon app={app} size={27} />
    <h1>{app.name}</h1>
    <p>{app.description}</p>
  </div>
}
