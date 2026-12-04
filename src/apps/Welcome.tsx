import { ArrowDownToLine, ArrowRight, Sparkles, UserRound } from 'lucide-react'
import { introduction } from '../content/portfolio'
import type { AppProps } from './registry'

export function Welcome({ open }: AppProps) {
  return <div className="welcome">
    <div className="welcome-orbit" aria-hidden="true"><Sparkles size={72} strokeWidth={1} /></div>
    <div className="welcome-content">
      <p className="eyebrow"><Sparkles size={14} /> HELLO, WORLD!</p>
      <h1>{introduction.name}</h1>
      <p className="welcome-role">{introduction.role}</p>
      <p className="welcome-copy">{introduction.message}</p>
      <div className="welcome-actions">
        <button className="primary" onClick={() => open('projects')}>Explore my work <ArrowRight size={16} /></button>
        <button onClick={() => open('about')}><UserRound size={15} /> Get to know me</button>
        <button onClick={() => open('resume')}><ArrowDownToLine size={15} /> View résumé</button>
      </div>
      <p className="availability"><span /> Open to opportunities</p>
    </div>
  </div>
}
