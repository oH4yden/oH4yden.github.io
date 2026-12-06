import { create } from 'zustand'
import type { AboutSectionId } from '../apps/about/AboutMe'
import type { SkillsSectionId } from '../content/skills'
import type { HobbyId } from '../content/life'
import { defaultProjectsNavigation, type ProjectsNavigation } from '../apps/projects/navigation'
import { defaultResumeView, type ResumeView } from '../apps/resume/resumeView'
import { apps, type AppId, type AppLaunchOptions } from '../apps/registry'
import { center, fit, type Area, type Rect } from '../windows/geometry'

interface LifeNavigation {
  hobbyId?: HobbyId
  scrollTop: number
}

const defaultLifeNavigation: LifeNavigation = { scrollTop: 0 }

export interface AppWindow {
  id: AppId
  rect: Rect
  minimized: boolean
  maximized: boolean
  aboutSection?: AboutSectionId
  skillsSection?: SkillsSectionId
  projects?: ProjectsNavigation
  life?: LifeNavigation
  resume?: ResumeView
}
interface WindowStore {
  windows: AppWindow[]
  open: (id: AppId, area: Area, options?: AppLaunchOptions) => void
  focus: (id: AppId) => void
  close: (id: AppId) => void
  minimize: (id: AppId) => void
  maximize: (id: AppId) => void
  move: (id: AppId, rect: Rect) => void
  showDesktop: () => void
  selectAboutSection: (section: AboutSectionId) => void
  selectSkillsSection: (section: SkillsSectionId) => void
  updateProjects: (changes: Partial<ProjectsNavigation>) => void
  updateLife: (changes: Partial<LifeNavigation>) => void
  updateResume: (changes: Partial<ResumeView>) => void
}

export const activeWindow = (windows: AppWindow[]) => windows.findLast(window => !window.minimized)?.id

export const useWindows = create<WindowStore>(set => ({
  windows: [],
  open: (id, area, options) => set(({ windows }) => {
    const project = options && 'projectId' in options ? options : undefined
    const hobbyId = options && 'hobbyId' in options ? options.hobbyId : undefined
    const existing = windows.find(window => window.id === id)
    if (existing) {
      const restored = { ...existing, minimized: false }
      if (id === 'projects' && project) {
        restored.projects = { ...defaultProjectsNavigation, ...existing.projects, projectId: project.projectId, sectionId: project.sectionId }
      }
      if (id === 'life' && hobbyId && hobbyId !== existing.life?.hobbyId) {
        restored.life = { ...defaultLifeNavigation, hobbyId }
      }
      return { windows: [...windows.filter(window => window.id !== id), restored] }
    }
    const app = apps[id]
    const rect = app.opensLeft ? fit({
      x: Math.round(area.width * .046),
      y: Math.round(Math.max(0, area.height - app.height) * .42),
      width: Math.min(app.width, Math.max(app.minWidth, Math.round(area.width * .66))),
      height: app.height,
    }, area) : center(app, area, (windows.length % 5) * 24)
    const entry: AppWindow = { id, rect, minimized: false, maximized: false }
    if (id === 'about') entry.aboutSection = 'overview'
    if (id === 'skills') entry.skillsSection = 'overview'
    if (id === 'projects') entry.projects = { ...defaultProjectsNavigation, ...project }
    if (id === 'life') entry.life = hobbyId ? { ...defaultLifeNavigation, hobbyId } : { ...defaultLifeNavigation }
    if (id === 'resume') entry.resume = { ...defaultResumeView }
    return { windows: [...windows, entry] }
  }),
  focus: id => set(({ windows }) => {
    const window = windows.find(window => window.id === id && !window.minimized)
    return window ? { windows: [...windows.filter(entry => entry.id !== id), window] } : { windows }
  }),
  close: id => set(({ windows }) => ({ windows: windows.filter(window => window.id !== id) })),
  minimize: id => set(({ windows }) => ({ windows: windows.map(window => window.id === id ? { ...window, minimized: true } : window) })),
  maximize: id => set(({ windows }) => ({ windows: windows.map(window => window.id === id ? { ...window, maximized: !window.maximized } : window) })),
  move: (id, rect) => set(({ windows }) => ({ windows: windows.map(window => window.id === id ? { ...window, rect } : window) })),
  showDesktop: () => set(({ windows }) => ({ windows: windows.map(window => ({ ...window, minimized: true })) })),
  selectAboutSection: aboutSection => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'about' ? { ...window, aboutSection } : window),
  })),
  selectSkillsSection: skillsSection => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'skills' ? { ...window, skillsSection } : window),
  })),
  updateProjects: changes => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'projects'
      ? { ...window, projects: { ...defaultProjectsNavigation, ...window.projects, ...changes } }
      : window),
  })),
  updateLife: changes => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'life'
      ? { ...window, life: { ...defaultLifeNavigation, ...window.life, ...changes } }
      : window),
  })),
  updateResume: changes => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'resume'
      ? { ...window, resume: { ...defaultResumeView, ...window.resume, ...changes } }
      : window),
  })),
}))
