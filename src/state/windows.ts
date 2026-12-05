import { create } from 'zustand'
import type { AboutSectionId } from '../apps/about/AboutMe'
import { defaultProjectsNavigation, type ProjectsNavigation } from '../apps/projects/navigation'
import { apps, type AppId, type AppLaunchOptions } from '../apps/registry'
import { center, fit, type Area, type Rect } from '../windows/geometry'

export interface AppWindow {
  id: AppId
  rect: Rect
  minimized: boolean
  maximized: boolean
  aboutSection?: AboutSectionId
  projects?: ProjectsNavigation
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
  updateProjects: (changes: Partial<ProjectsNavigation>) => void
}

export const activeWindow = (windows: AppWindow[]) => windows.findLast(window => !window.minimized)?.id

export const useWindows = create<WindowStore>(set => ({
  windows: [],
  open: (id, area, options) => set(({ windows }) => {
    const projectId = id === 'projects' ? options?.projectId : undefined
    const existing = windows.find(window => window.id === id)
    if (existing) {
      const restored = { ...existing, minimized: false }
      if (projectId) {
        restored.projects = { ...defaultProjectsNavigation, ...existing.projects, projectId, sectionId: undefined }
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
    if (id === 'projects') entry.projects = { ...defaultProjectsNavigation, projectId }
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
  updateProjects: changes => set(({ windows }) => ({
    windows: windows.map(window => window.id === 'projects'
      ? { ...window, projects: { ...defaultProjectsNavigation, ...window.projects, ...changes } }
      : window),
  })),
}))
