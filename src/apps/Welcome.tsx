import { introduction } from '../content/portfolio'
import { Availability } from '../ui/Availability'
import type { AppProps } from './registry'

export function Welcome({ open }: AppProps) {
  return <div className="welcome">
    <div className="welcome-content">
      <p className="welcome-greeting">Hello, world!</p>
      <h1>{introduction.name}</h1>
      <p className="welcome-role">{introduction.role}</p>
      <p className="welcome-copy">{introduction.message}</p>
      <div className="welcome-actions">
        <button className="glass-button primary-button" onClick={() => open('projects')}>Explore my work</button>
        <button className="glass-button" onClick={() => open('about')}>Get to know me</button>
        <button className="glass-button" onClick={() => open('resume')}>View résumé</button>
      </div>
      <Availability />
    </div>
  </div>
}
