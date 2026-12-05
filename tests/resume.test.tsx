import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { appList, apps } from '../src/apps/registry'
import { fitResumeWidth, resumeDeviceScale, stepResumeZoom } from '../src/apps/resume/resumeView'
import { useWindows } from '../src/state/windows'

const area = { width: 1350, height: 850 }
const store = useWindows.getState

describe('Résumé', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('opens the viewer and places the original app between Technical Skills and My Life', () => {
    expect(appList.filter(app => app.shortcut).map(app => app.id)).toEqual([
      'welcome', 'about', 'projects', 'skills', 'resume', 'life',
    ])
    store().open('resume', area)
    const app = apps.resume
    const markup = renderToStaticMarkup(<app.component app={app} window={store().windows[0]} mobile={false} open={() => {}} />)

    expect(markup).toContain('class="resume-toolbar"')
    expect(markup).toContain('download="Hayden-Lau-CV.pdf"')
    expect(markup).toContain('aria-label="Open original PDF"')
    expect(markup).toContain('class="resume-loading"')
  })

  it('retains the current page, zoom and scroll only while the window remains open', () => {
    store().open('resume', area)
    store().updateResume({ page: 2, zoom: 1.5, scrollTop: 375, scrollLeft: 60 })
    store().minimize('resume')
    store().open('resume', area)

    expect(store().windows[0]).toMatchObject({
      minimized: false,
      resume: { page: 2, zoom: 1.5, scrollTop: 375, scrollLeft: 60 },
    })

    store().close('resume')
    store().open('resume', area)
    expect(store().windows[0].resume).toEqual({ page: 1, zoom: null, scrollTop: 0, scrollLeft: 0 })
  })

  it('fits a Letter page on mobile and bounds zoom and canvas memory on large screens', () => {
    expect(fitResumeWidth(350, 612) * 612).toBeCloseTo(350)
    expect(fitResumeWidth(2350, 612) * 612).toBeCloseTo(2350)
    expect(stepResumeZoom(0.3, -1)).toBe(0.25)
    expect(stepResumeZoom(2.95, 1)).toBe(3)

    const width = 612 * 3
    const height = 792 * 3
    const ratio = resumeDeviceScale(width, height, 3)
    expect(Math.max(width, height) * ratio).toBeLessThanOrEqual(4096)
    expect(width * height * ratio ** 2).toBeLessThanOrEqual(5_000_001)
  })
})
