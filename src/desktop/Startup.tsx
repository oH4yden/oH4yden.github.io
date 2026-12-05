import { useEffect, useRef } from 'react'
import { Brand } from '../ui/Brand'

export const startupDuration = 1750

export function Startup({ finish }: { finish: () => void }) {
  const skip = useRef<HTMLButtonElement>(null)
  useEffect(() => { skip.current?.focus() }, [])

  return <div className="startup" role="dialog" aria-modal="true" aria-label="Starting HaydenOS"
    onKeyDown={event => {
      if (event.key === 'Escape') finish()
      if (event.key === 'Tab') event.preventDefault()
    }}>
    <div className="startup-center">
      <Brand size={110} />
      <span className="startup-progress" aria-hidden="true" />
    </div>
    <button ref={skip} className="startup-skip glass-button" onClick={finish}>Skip startup</button>
  </div>
}
