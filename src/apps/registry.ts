import type { ComponentType } from 'react'
import { Camera, CircleUserRound, CodeXml, FileText, Heart, Mail, Settings, Sparkles, SquareTerminal, type LucideIcon } from 'lucide-react'
import { Welcome } from './Welcome'
import { MyLife, Placeholder } from './Placeholders'

export type AppId = 'welcome' | 'about' | 'projects' | 'life' | 'resume' | 'terminal' | 'gallery' | 'contact' | 'settings'
export interface AppProps {
  app: AppDefinition
  open: (id: AppId) => void
}
export interface AppDefinition {
  id: AppId
  name: string
  icon: LucideIcon
  component: ComponentType<AppProps>
  width: number
  height: number
  minWidth: number
  minHeight: number
  tone: string
  description: string
  shortcut?: boolean
}

export const apps: Record<AppId, AppDefinition> = {
  welcome: { id: 'welcome', name: 'Welcome', icon: Sparkles, component: Welcome, width: 700, height: 450, minWidth: 390, minHeight: 310, tone: 'violet', description: 'Your starting point on HaydenOS.', shortcut: true },
  about: { id: 'about', name: 'About Me', icon: CircleUserRound, component: Placeholder, width: 510, height: 350, minWidth: 280, minHeight: 240, tone: 'blue', description: 'A little more about Hayden, including education and interests.', shortcut: true },
  projects: { id: 'projects', name: 'Projects', icon: CodeXml, component: Placeholder, width: 560, height: 380, minWidth: 300, minHeight: 240, tone: 'mint', description: 'A home for technical projects and the stories behind them.', shortcut: true },
  life: { id: 'life', name: 'My Life', icon: Heart, component: MyLife, width: 540, height: 390, minWidth: 300, minHeight: 240, tone: 'pink', description: 'The things I enjoy away from my keyboard.', shortcut: true },
  resume: { id: 'resume', name: 'Résumé', icon: FileText, component: Placeholder, width: 530, height: 390, minWidth: 280, minHeight: 240, tone: 'amber', description: 'Education, skills, and experience will live here.' },
  terminal: { id: 'terminal', name: 'Terminal', icon: SquareTerminal, component: Placeholder, width: 540, height: 340, minWidth: 300, minHeight: 220, tone: 'slate', description: 'A future command-line way to explore HaydenOS.' },
  gallery: { id: 'gallery', name: 'Gallery', icon: Camera, component: Placeholder, width: 540, height: 360, minWidth: 280, minHeight: 240, tone: 'indigo', description: 'A space for photos and memories.' },
  contact: { id: 'contact', name: 'Contact', icon: Mail, component: Placeholder, width: 480, height: 320, minWidth: 280, minHeight: 220, tone: 'cyan', description: 'Ways to get in touch will appear here.' },
  settings: { id: 'settings', name: 'Settings', icon: Settings, component: Placeholder, width: 480, height: 320, minWidth: 280, minHeight: 220, tone: 'silver', description: 'Desktop preferences will appear here in a later phase.' },
}
export const appList = Object.values(apps)
