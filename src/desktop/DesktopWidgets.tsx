import { Activity, Check, Pin } from 'lucide-react'
import { introduction } from '../content/portfolio'
import { site } from '../content/site'
import { widgetContent, widgets } from '../content/widgets'
import { usePreferences } from '../state/preferences'
import { Availability } from '../ui/Availability'
import { Brand } from '../ui/Brand'

export function DesktopWidgets() {
  const visible = usePreferences(state => state.widgets)
  const shown = widgets.filter(widget => visible[widget.id])
  if (shown.length === 0) return null

  const content = {
    status: <>
      <p className="widget-headline">{widgetContent.statusHeadline}</p>
      <p className="widget-caption">{introduction.role}</p>
      <Availability />
    </>,
    'sticky-note': <ul className="widget-checklist" role="list">
      {widgetContent.stickyNote.items.map(({ label, completed }) => <li key={label} data-completed={completed}>
        <span className="widget-checkmark" aria-hidden="true">{completed && <Check size={11} strokeWidth={2.5} />}</span>
        <span className="widget-task">{label}</span>
        <span className="sr-only">{completed ? ' (completed)' : ' (incomplete)'}</span>
      </li>)}
    </ul>,
    system: <>
      <Brand size={21} />
      <dl className="widget-details">
        <div><dt>Version</dt><dd><code>{site.version}</code></dd></div>
        <div><dt>Status</dt><dd>{site.status}</dd></div>
      </dl>
    </>,
  }

  return <aside className="desktop-widgets" aria-label="Desktop widgets">
    {shown.map(widget => <section key={widget.id}
      className="widget glass-surface" data-widget={widget.id} aria-labelledby={`widget-${widget.id}`}>
      <h2 id={`widget-${widget.id}`}>{widget.id === 'sticky-note' ? widgetContent.stickyNote.title : widget.name}
        {widget.id === 'status' && <Activity size={14} aria-hidden="true" />}
        {widget.id === 'sticky-note' && <Pin size={15} aria-hidden="true" />}
      </h2>
      {content[widget.id]}
    </section>)}
  </aside>
}
