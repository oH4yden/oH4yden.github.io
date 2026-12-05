import { Folder } from 'lucide-react'
import { lifeFolders } from '../content/portfolio'
import { AppIcon } from '../ui/AppIcon'
import type { AppProps } from './registry'

export function Placeholder({ app }: AppProps) {
  return <div className="placeholder">
    <AppIcon app={app} size={27} />
    <h1>{app.name}</h1>
    <p>{app.description}</p>
  </div>
}

export function MyLife(props: AppProps) {
  return <><Placeholder {...props} /><ul className="folder-grid">
    {lifeFolders.map(name => <li key={name}><Folder size={20} /><span>{name}</span><small>Coming later</small></li>)}
  </ul></>
}
