const startupKey = 'haydenos.startup'

export function getSessionStorage() {
  try {
    return window.sessionStorage
  } catch {
    return undefined
  }
}

export function shouldPlayStartup(enabled: boolean, reducedMotion: boolean, storage?: Pick<Storage, 'getItem'>) {
  if (!enabled || reducedMotion || !storage) return false
  try {
    return storage.getItem(startupKey) === null
  } catch {
    return false
  }
}

export function markStartupHandled(storage?: Pick<Storage, 'setItem'>) {
  try {
    storage?.setItem(startupKey, 'seen')
  } catch {
    // Storage may be disabled by browser settings.
  }
}
