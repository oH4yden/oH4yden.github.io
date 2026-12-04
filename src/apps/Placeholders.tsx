import { Folder } from 'lucide-react'
import { lifeFolders } from '../content/portfolio'
import type { AppProps } from './registry'

export function Placeholder({ app }: AppProps) {
  return <div className="placeholder">
    <span className="app-icon" data-tone={app.tone}><app.icon size={27} /></span>
    <h1>{app.name}</h1>
    <p>{app.description}</p>
  </div>
}

export function MyLife(props: AppProps) {
  return <><Placeholder {...props} /><ul className="folder-grid">
    {lifeFolders.map(name => <li key={name}><Folder size={20} /><span>{name}</span><small>Coming later</small></li>)}
  </ul></>
}
