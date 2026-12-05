import { describe, expect, it } from 'vitest'
import { createPreferences } from '../src/state/preferences'
import { markStartupHandled, shouldPlayStartup } from '../src/desktop/startupSession'

function memoryStorage() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value) },
  }
}

describe('desktop preferences', () => {
  it('preserves individual widget and motion changes across store instances', () => {
    const storage = memoryStorage()
    const store = createPreferences(() => storage)
    store.getState().setWidget('sticky-note', false)
    store.getState().setMotion('startup', false)
    store.getState().setMotion('background', false)
    store.getState().setMotion('reduced', true)

    expect(createPreferences(() => storage).getState()).toMatchObject({
      widgets: { status: true, 'sticky-note': false, system: true },
      motion: { startup: false, background: false, reduced: true },
    })
  })

  it.each(['city-after-dark', 'liquid-glass', 'cosmic-glass'])('migrates legacy %s preferences', theme => {
    const storage = memoryStorage()
    const key = 'haydenos.preferences'
    const widgets = { status: false, 'sticky-note': true, system: false }
    const motion = { startup: false, background: false, reduced: true }
    storage.setItem(key, JSON.stringify({ theme, wallpaper: theme, font: 'custom', widgets, motion }))

    const state = createPreferences(() => storage).getState()
    expect(state).toMatchObject({ widgets, motion })
    expect(state).not.toHaveProperty('theme')
    expect(state).not.toHaveProperty('setTheme')
    expect(JSON.parse(storage.getItem(key)!)).toEqual({ widgets, motion })
  })

  it('recovers known values and supplies defaults for invalid or missing values', () => {
    const storage = memoryStorage()
    storage.setItem('haydenos.preferences', JSON.stringify({
      theme: 'toString', widgets: { status: false, system: 'off' }, motion: { background: false },
    }))

    expect(createPreferences(() => storage).getState()).toMatchObject({
      widgets: { status: false, 'sticky-note': true, system: true },
      motion: { startup: true, background: false, reduced: false },
    })
  })

  it('recovers from malformed stored JSON', () => {
    const storage = memoryStorage()
    storage.setItem('haydenos.preferences', '{')
    expect(createPreferences(() => storage).getState()).toMatchObject({
      widgets: { status: true, 'sticky-note': true, system: true },
      motion: { startup: true, background: true, reduced: false },
    })
  })

  it('persists a reset to defaults', () => {
    const storage = memoryStorage()
    const store = createPreferences(() => storage)
    store.getState().setWidget('system', false)
    store.getState().setMotion('reduced', true)
    store.getState().reset()

    expect(createPreferences(() => storage).getState()).toMatchObject({
      widgets: { status: true, 'sticky-note': true, system: true },
      motion: { startup: true, background: true, reduced: false },
    })
  })

  it('allows changes in memory when browser storage is blocked', () => {
    const store = createPreferences(() => { throw new Error('Storage unavailable') })
    store.getState().setWidget('system', false)
    expect(store.getState().widgets.system).toBe(false)
  })

  it('keeps legacy widget and motion choices when the migration cannot write', () => {
    const store = createPreferences(() => ({
      getItem: () => JSON.stringify({ theme: 'liquid-glass', widgets: { status: false }, motion: { reduced: true } }),
      setItem: () => { throw new Error('Storage is read-only') },
    }))

    expect(store.getState()).toMatchObject({ widgets: { status: false }, motion: { reduced: true } })
  })
})

describe('startup session', () => {
  it('runs on the first entry and skips later entries in the same session', () => {
    const storage = memoryStorage()
    expect(shouldPlayStartup(true, false, storage)).toBe(true)
    markStartupHandled(storage)
    expect(shouldPlayStartup(true, false, storage)).toBe(false)
    expect(shouldPlayStartup(true, false, memoryStorage())).toBe(true)
  })

  it('skips when disabled or when reduced motion is in effect', () => {
    const storage = memoryStorage()
    expect(shouldPlayStartup(false, false, storage)).toBe(false)
    expect(shouldPlayStartup(true, true, storage)).toBe(false)
  })

  it('skips when session storage is unavailable', () => {
    expect(shouldPlayStartup(true, false)).toBe(false)
    expect(shouldPlayStartup(true, false, { getItem: () => { throw new Error('Storage unavailable') } })).toBe(false)
  })
})
