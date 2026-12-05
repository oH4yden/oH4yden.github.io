export const widgets = [
  { id: 'status', name: 'My Status' },
  { id: 'sticky-note', name: 'Sticky Note' },
  { id: 'system', name: 'System Information' },
] as const

export type WidgetId = (typeof widgets)[number]['id']

export const widgetContent = {
  statusHeadline: 'Recently finished uni!',
  stickyNote: {
    title: 'Note to self',
    items: [
      { label: 'Finish uni', completed: true },
      { label: 'Find a job', completed: false },
      { label: 'Finish HaydenOS', completed: false },
      { label: 'Hit a new gym PR', completed: false },
    ],
  },
}
