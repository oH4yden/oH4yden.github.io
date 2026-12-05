import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { widgets } from '../content/widgets'
import { useSystemMotion } from '../hooks/useSystemMotion'
import { usePreferences } from '../state/preferences'

function Switch({ label, checked, onChange }: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return <label className="setting-switch">
    <span>{label}</span>
    <input type="checkbox" role="switch" checked={checked} onChange={event => onChange(event.target.checked)} />
    <span className="switch-track" aria-hidden="true" />
  </label>
}

const motionOptions = [
  { id: 'startup', label: 'Play startup animation' },
  { id: 'background', label: 'Animate wallpaper ambience' },
  { id: 'reduced', label: 'Reduce nonessential motion' },
] as const

export function Settings() {
  const preferences = usePreferences()
  const systemReducedMotion = useSystemMotion()
  const [resetNotice, setResetNotice] = useState(false)

  return <div className="settings" onChange={() => setResetNotice(false)}>
    <h1>Settings</h1>
    <section className="settings-section">
      <h2>Desktop widgets</h2>
      <p className="setting-note">Widgets appear on larger desktops.</p>
      <div className="setting-list">
        {widgets.map(widget => <Switch key={widget.id} label={widget.name} checked={preferences.widgets[widget.id]}
          onChange={visible => preferences.setWidget(widget.id, visible)} />)}
      </div>
    </section>
    <section className="settings-section">
      <h2>Animations</h2>
      {systemReducedMotion && <p className="setting-note">Your system’s reduced-motion setting is active.</p>}
      <div className="setting-list">
        {motionOptions.map(option => <Switch key={option.id} label={option.label} checked={preferences.motion[option.id]}
          onChange={enabled => preferences.setMotion(option.id, enabled)} />)}
      </div>
    </section>
    <section className="settings-section settings-reset">
      <div className="settings-reset-row">
        <h2>Reset preferences</h2>
        <button className="glass-button" onClick={() => { preferences.reset(); setResetNotice(true) }}>
          <RotateCcw size={15} aria-hidden="true" /> Restore defaults
        </button>
      </div>
      <p role="status">{resetNotice ? 'Default preferences restored.' : ''}</p>
    </section>
  </div>
}
