import { beforeEach, describe, expect, it } from 'vitest'
import { appList } from '../src/apps/registry'
import { activeWindow, useWindows } from '../src/state/windows'
import { fit } from '../src/windows/geometry'

const area = { width: 1100, height: 700 }
const store = useWindows.getState

describe('window management', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('opens every registered app and keeps only one of each', () => {
    for (const app of appList) store().open(app.id, area)
    expect(store().windows.map(window => window.id)).toEqual(appList.map(app => app.id))
    store().open('welcome', area)
    expect(store().windows).toHaveLength(appList.length)
    expect(activeWindow(store().windows)).toBe('welcome')
  })

  it('focuses, minimises, restores and closes windows', () => {
    store().open('welcome', area)
    store().open('projects', area)
    store().focus('welcome')
    expect(activeWindow(store().windows)).toBe('welcome')
    store().minimize('welcome')
    expect(activeWindow(store().windows)).toBe('projects')
    store().open('welcome', area)
    expect(activeWindow(store().windows)).toBe('welcome')
    store().close('welcome')
    expect(store().windows.map(window => window.id)).toEqual(['projects'])
  })

  it('retains the moved and resized rectangle across maximise and restore', () => {
    store().open('projects', area)
    const rect = { x: 81, y: 35, width: 410, height: 350 }
    store().move('projects', rect)
    store().maximize('projects')
    expect(store().windows[0]).toMatchObject({ maximized: true, rect })
    store().maximize('projects')
    expect(store().windows[0]).toMatchObject({ maximized: false, rect })
  })

  it('returns to the desktop without closing applications', () => {
    store().open('welcome', area)
    store().open('life', area)
    store().showDesktop()
    expect(activeWindow(store().windows)).toBeUndefined()
    expect(store().windows).toHaveLength(2)
  })

  it('contains windows when the available area shrinks', () => {
    expect(fit({ x: 150, y: -30, width: 540, height: 300 }, { width: 420, height: 360 }))
      .toEqual({ x: 0, y: 0, width: 420, height: 300 })
  })

  it('opens Welcome toward the shortcuts and leaves the right half available for the wallpaper', () => {
    store().open('welcome', { width: 1400, height: 760 })
    const { x, width } = store().windows[0].rect
    expect(x).toBeLessThan(100)
    expect(x + width).toBeLessThan(780)
  })

  it('keeps the initial Welcome window inside a compact workspace', () => {
    store().open('welcome', { width: 590, height: 400 })
    const { x, y, width, height } = store().windows[0].rect
    expect(x + width).toBeLessThanOrEqual(590)
    expect(y + height).toBeLessThanOrEqual(400)
    expect(width).toBeLessThan(590)
  })
})
