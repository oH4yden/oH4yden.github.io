import { create } from 'zustand'
import { apps, type AppId } from '../apps/registry'
import { center, type Area, type Rect } from '../windows/geometry'

export interface AppWindow {
  id: AppId
  rect: Rect
  minimized: boolean
  maximized: boolean
}
interface WindowStore {
  windows: AppWindow[]
  open: (id: AppId, area: Area) => void
  focus: (id: AppId) => void
  close: (id: AppId) => void
  minimize: (id: AppId) => void
  maximize: (id: AppId) => void
  move: (id: AppId, rect: Rect) => void
  showDesktop: () => void
}

export const activeWindow = (windows: AppWindow[]) => windows.findLast(window => !window.minimized)?.id

export const useWindows = create<WindowStore>(set => ({
  windows: [],
  open: (id, area) => set(({ windows }) => {
    const existing = windows.find(window => window.id === id)
    if (existing) return { windows: [...windows.filter(window => window.id !== id), { ...existing, minimized: false }] }
    const rect = center(apps[id], area, (windows.length % 5) * 24)
    return { windows: [...windows, { id, rect, minimized: false, maximized: false }] }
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
}))
