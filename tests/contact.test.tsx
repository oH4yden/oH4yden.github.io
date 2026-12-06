import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Contact } from '../src/apps/Contact'
import { appList, apps } from '../src/apps/registry'
import { profile } from '../src/content/profile'
import { useWindows } from '../src/state/windows'

describe('Contact', () => {
  it('opens the configured contact methods from the existing launcher', () => {
    const app = apps.contact
    expect(appList).toContain(app)
    expect(app.shortcut).toBeFalsy()
    useWindows.getState().open('contact', { width: 1200, height: 800 })
    const window = useWindows.getState().windows.find(entry => entry.id === 'contact')!
    const markup = renderToStaticMarkup(<app.component app={app} window={window} mobile={false} open={() => {}} />)

    expect(markup).toContain('Let&#x27;s connect.')
    expect(markup).toContain(profile.availability)
    expect(markup).toMatch(/href="mailto:[^"]+"/)
    expect(markup).toContain('aria-label="Copy email address"')
    expect(markup).toContain('href="https://github.com/oH4yden" target="_blank" rel="noopener noreferrer"')
    expect(markup).toContain('href="https://www.linkedin.com/in/haydenjai/" target="_blank" rel="noopener noreferrer"')
    expect(markup).toContain('View my CV')
  })

  it('omits email when blank and shows a configured LinkedIn profile as a safe external link', () => {
    const markup = renderToStaticMarkup(<Contact open={() => {}} details={{
      email: ' ',
      githubUrl: 'https://github.com/example',
      linkedinUrl: 'https://www.linkedin.com/in/contact-test/',
      availability: 'Available soon',
    }} />)

    expect(markup).not.toContain('mailto:')
    expect(markup).not.toContain('Copy email address')
    expect(markup).toContain('href="https://www.linkedin.com/in/contact-test/" target="_blank" rel="noopener noreferrer"')
    expect(markup).toContain('www.linkedin.com/in/contact-test')
    expect(markup).toContain('Available soon')
  })

  it('omits invalid or non-HTTPS profiles', () => {
    const markup = renderToStaticMarkup(<Contact open={() => {}} details={{
      githubUrl: 'github.com/example',
      linkedinUrl: 'javascript:void(0)',
      availability: 'Available soon',
    }} />)

    expect(markup).not.toContain('<a ')
    expect(markup).toContain('View my CV')
  })

  it('omits the LinkedIn row when no profile is configured', () => {
    const markup = renderToStaticMarkup(<Contact open={() => {}} details={{
      githubUrl: 'https://github.com/example',
      availability: 'Available soon',
    }} />)

    expect(markup).not.toContain('LinkedIn')
  })
})
