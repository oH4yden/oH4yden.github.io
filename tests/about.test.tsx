import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { apps } from '../src/apps/registry'
import { activeWindow, useWindows } from '../src/state/windows'

const area = { width: 1200, height: 750 }
const store = useWindows.getState

describe('About Me', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('opens the profile Overview with all four internal tabs available', () => {
    const app = apps.about
    store().open('about', area)
    const markup = renderToStaticMarkup(<app.component app={app} window={store().windows[0]} mobile={false} open={() => {}} />)
    const tabs = markup.match(/<button\b[^>]*role="tab"[^>]*>.*?<\/button>/g) ?? []
    const selected = tabs.filter(tab => tab.includes('aria-selected="true"'))

    expect(tabs).toHaveLength(4)
    expect(selected).toHaveLength(1)
    expect(selected[0]).toContain('Overview')
    expect(markup).toContain('Hayden Lau')
    expect(markup).toContain('University of Auckland')
    expect(markup).toContain('I grew up in Hong Kong and moved to New Zealand')
    expect(markup).not.toContain('profile-avatar')
    expect(markup).not.toContain('<img')
  })

  it('uses the horizontal navigation in the mobile shell', () => {
    const app = apps.about
    store().open('about', area)
    const markup = renderToStaticMarkup(<app.component app={app} window={store().windows[0]} mobile open={() => {}} />)

    expect(markup).toContain('aria-orientation="horizontal"')
  })

  it('remembers the selected section when restoring the same window', () => {
    store().open('about', area)
    store().selectAboutSection('education')
    store().minimize('about')
    store().open('about', area)

    expect(store().windows).toHaveLength(1)
    expect(store().windows[0]).toMatchObject({ id: 'about', aboutSection: 'education', minimized: false })
    expect(activeWindow(store().windows)).toBe('about')
  })

  it('starts a fresh Overview after closing the About Me window', () => {
    store().open('about', area)
    store().selectAboutSection('interests')
    store().close('about')
    store().open('about', area)

    expect(store().windows[0]).toMatchObject({ id: 'about', aboutSection: 'overview' })
  })

  it('renders the last section from the window snapshot during a close animation', () => {
    store().open('about', area)
    store().selectAboutSection('education')
    const props = { app: apps.about, open: () => {}, window: store().windows[0], mobile: false }
    store().close('about')

    const markup = renderToStaticMarkup(<apps.about.component {...props} />)

    expect(markup).toContain('<h1>Education</h1>')
    expect(markup).toContain('ACCA Capstone Platform')
  })

  it('keeps section changes inside About Me while other apps remain open', () => {
    store().open('about', area)
    store().open('projects', area)
    store().selectAboutSection('journey')

    expect(store().windows.map(window => window.id)).toEqual(['about', 'projects'])
    expect(store().windows[0].aboutSection).toBe('journey')
    expect(store().windows[1].aboutSection).toBeUndefined()
  })
})
