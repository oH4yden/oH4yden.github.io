import type { ComponentType } from 'react'
import type { ProjectReference } from '../content/projects'
import type { HobbyId } from '../content/life'
import type { AppWindow } from '../state/windows'
import { Welcome } from './Welcome'
import { Placeholder } from './Placeholders'
import { Settings } from './Settings'
import { AboutMe } from './about/AboutMe'
import { Projects } from './projects/Projects'
import { TechnicalSkills } from './skills/TechnicalSkills'
import { Resume } from './resume/Resume'
import { Contact } from './Contact'
import { MyLife } from './life/MyLife'

export type AppId = 'welcome' | 'about' | 'projects' | 'skills' | 'life' | 'resume' | 'terminal' | 'gallery' | 'contact' | 'settings'
export type AppLaunchOptions = ProjectReference | { hobbyId: HobbyId }
export type OpenApp = (id: AppId, options?: AppLaunchOptions) => void

export interface AppProps {
  app: AppDefinition
  window: AppWindow
  mobile: boolean
  open: OpenApp
}
export interface AppDefinition {
  id: AppId
  name: string
  component: ComponentType<AppProps>
  width: number
  height: number
  minWidth: number
  minHeight: number
  description: string
  shortcut?: boolean
  opensLeft?: boolean
}

export const apps: Record<AppId, AppDefinition> = {
  welcome: { id: 'welcome', name: 'Welcome', component: Welcome, width: 685, height: 454, minWidth: 390, minHeight: 310, description: 'Your starting point on HaydenOS.', shortcut: true, opensLeft: true },
  about: { id: 'about', name: 'About Me', component: AboutMe, width: 900, height: 680, minWidth: 310, minHeight: 290, description: 'Hayden’s profile, journey, education and interests.', shortcut: true },
  projects: { id: 'projects', name: 'Projects', component: Projects, width: 1020, height: 700, minWidth: 320, minHeight: 320, description: 'A home for technical projects and the stories behind them.', shortcut: true },
  skills: { id: 'skills', name: 'Technical Skills', component: TechnicalSkills, width: 924, height: 680, minWidth: 320, minHeight: 320, description: 'Technical experience, project references, and areas to explore.', shortcut: true },
  resume: { id: 'resume', name: 'Résumé', component: Resume, width: 868, height: 720, minWidth: 320, minHeight: 300, description: 'Read, download, or print the original résumé PDF.', shortcut: true },
  life: { id: 'life', name: 'My Life', component: MyLife, width: 876, height: 808, minWidth: 300, minHeight: 240, description: 'A personal journal and hobby explorer.', shortcut: true },
  terminal: { id: 'terminal', name: 'Terminal', component: Placeholder, width: 540, height: 340, minWidth: 300, minHeight: 220, description: 'A future command-line way to explore HaydenOS.' },
  gallery: { id: 'gallery', name: 'Gallery', component: Placeholder, width: 540, height: 360, minWidth: 280, minHeight: 240, description: 'A space for photos and memories.' },
  contact: { id: 'contact', name: 'Contact', component: Contact, width: 482, height: 468, minWidth: 280, minHeight: 220, description: 'Public contact details, profiles and a link to Résumé.' },
  settings: { id: 'settings', name: 'Settings', component: Settings, width: 540, height: 600, minWidth: 310, minHeight: 300, description: 'Desktop widgets and animation preferences.' },
}
export const appList = Object.values(apps)
