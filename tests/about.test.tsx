import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { apps } from '../src/apps/registry'
import { interests } from '../src/content/profile'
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

  it('renders the configured interests as numbered launch buttons and includes only available photos', () => {
    store().open('about', area)
    store().selectAboutSection('interests')
    const markup = renderToStaticMarkup(<apps.about.component app={apps.about} window={store().windows[0]}
      mobile={false} open={() => {}} />)

    expect(markup.match(/<button\b[^>]*class="about-interest-control"/g)).toHaveLength(interests.length)
    expect([...markup.matchAll(/class="about-interest-number"[^>]*>(\d+)/g)].map(match => match[1]))
      .toEqual(interests.map((_, index) => String(index + 1).padStart(2, '0')))
    expect(markup).toContain('I mainly play maimai and enjoy improving my scores.')
    expect(markup).toContain('I enjoy lifting weights, going to the gym and challenging myself to get stronger.')
    expect(markup).not.toContain('Open My Life')
    expect(markup).not.toContain('Open Projects')
    const panels = markup.match(/<ol class="about-interests"[^>]*>.*?<\/ol>/)?.[0] ?? ''
    expect(panels).toContain('>Volleyball</span>')
    expect(panels).toContain('I enjoy playing volleyball and spending time on the court.')
    expect(panels.match(/<svg\b/g)).toHaveLength(interests.length)
    expect(panels.match(/class="[^"]*about-interest-chevron/g)).toHaveLength(interests.length)
    expect(markup.match(/class="about-interest-photo"/g) ?? []).toHaveLength(interests.filter(interest => interest.photo).length)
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
