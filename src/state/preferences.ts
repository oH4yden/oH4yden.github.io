import { create } from 'zustand'
import { widgets, type WidgetId } from '../content/widgets'

type StorageAccess = () => Pick<Storage, 'getItem' | 'setItem'> | undefined
type MotionId = keyof typeof defaultMotion

interface Preferences {
  widgets: Record<WidgetId, boolean>
  motion: Record<MotionId, boolean>
}

interface PreferenceStore extends Preferences {
  setWidget: (widget: WidgetId, visible: boolean) => void
  setMotion: (motion: MotionId, enabled: boolean) => void
  reset: () => void
}

const storageKey = 'haydenos.preferences'
const defaultMotion = { startup: true, background: true, reduced: false }
const defaultWidgets = Object.fromEntries(widgets.map(({ id }) => [id, true])) as Preferences['widgets']
const defaults: Preferences = { widgets: defaultWidgets, motion: defaultMotion }

function fields(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? value as Record<string, unknown> : {}
}

function readToggles<Id extends string>(value: unknown, defaults: Record<Id, boolean>) {
  const stored = fields(value)
  const result = { ...defaults }
  for (const key in defaults) {
    if (typeof stored[key] === 'boolean') result[key] = stored[key]
  }
  return result
}

function readPreferences(storage: StorageAccess): Preferences {
  try {
    const stored = fields(JSON.parse(storage()?.getItem(storageKey) ?? 'null'))
    const preferences: Preferences = {
      widgets: readToggles(stored.widgets, defaultWidgets),
      motion: readToggles(stored.motion, defaultMotion),
    }
    if (['theme', 'wallpaper', 'font'].some(key => Object.hasOwn(stored, key))) {
      writePreferences(storage, preferences)
    }
    return preferences
  } catch {
    return defaults
  }
}

function writePreferences(storage: StorageAccess, { widgets, motion }: Preferences) {
  try {
    storage()?.setItem(storageKey, JSON.stringify({ widgets, motion }))
  } catch {
    // The running desktop can still use the preferences in memory.
  }
}

export function createPreferences(storage: StorageAccess = () => globalThis.localStorage) {
  return create<PreferenceStore>((set, get) => {
    const update = (changes: Partial<Preferences>) => {
      set(changes)
      writePreferences(storage, get())
    }

    return {
      ...readPreferences(storage),
      setWidget: (id, visible) => update({ widgets: { ...get().widgets, [id]: visible } }),
      setMotion: (id, enabled) => update({ motion: { ...get().motion, [id]: enabled } }),
      reset: () => update(defaults),
    }
  })
}

export const usePreferences = createPreferences()
