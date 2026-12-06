import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { apps } from '../src/apps/registry'
import { interests } from '../src/content/profile'
import { activeWindow, useWindows } from '../src/state/windows'

const area = { width: 1260, height: 780 }
const store = useWindows.getState

function renderLife(mobile = false) {
  const app = apps.life
  const window = store().windows.find(entry => entry.id === 'life')!
  return renderToStaticMarkup(<app.component app={app} window={window} mobile={mobile} open={() => {}} />)
}

describe('My Life', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('opens the overview with four hobby panels, shared photographs and a route to Gallery', () => {
    store().open('life', area)
    const markup = renderLife()

    expect(markup).toContain('Life outside of code.')
    expect([...markup.matchAll(/data-hobby="([^"]+)"/g)].map(match => match[1]))
      .toEqual(['fitness', 'maimai', 'volleyball', 'travel'])
    expect(markup).toContain('Training, lifting and gym memories.')
    expect(markup).toContain('Time on the court and favourite highlights.')
    expect(markup).toContain('Photo albums')
    for (const interest of interests.filter(item => item.id !== 'technology')) {
      if (interest.photo) expect(markup).toContain(`src="${interest.photo.src}"`)
    }
    expect(markup).not.toContain('Coming later')
  })

  it.each([
    ['fitness', 'Gym &amp; Fitness', 'I enjoy going to the gym, lifting weights and challenging myself to get stronger. Bench press is one of my favourite exercises.'],
    ['maimai', 'maimai', 'I mainly play maimai and enjoy improving my scores.'],
    ['volleyball', 'Volleyball', 'I enjoy playing volleyball and spending time on the court.'],
    ['travel', 'Travel', 'I love travelling, exploring new places and trying different things.'],
  ] as const)('opens %s directly with its existing introduction and a way back', (hobbyId, name, introduction) => {
    store().open('life', area, { hobbyId })
    const markup = renderLife(true)

    expect(markup).toContain(`>${name}</h1>`)
    expect(markup).toContain(introduction)
    expect(markup).toContain('Back to My Life')
    expect(markup).not.toContain('role="tab"')
  })

  it('puts the fitness introduction and shared cover above the video highlights', () => {
    store().open('life', area, { hobbyId: 'fitness' })
    const markup = renderLife()
    const photo = interests.find(interest => interest.id === 'fitness')?.photo

    if (photo) {
      expect(markup).toContain(`src="${photo.src}"`)
      expect(markup).toContain(`object-position:${photo.position}`)
      expect(markup.indexOf('<h1')).toBeLessThan(markup.indexOf('I enjoy going to the gym'))
      expect(markup.indexOf('I enjoy going to the gym')).toBeLessThan(markup.indexOf('<img'))
      expect(markup.indexOf('<img')).toBeLessThan(markup.indexOf('Gym highlights'))
    }
    expect(markup).toContain('Gym highlights')
    for (const title of [
      '100 kg Bench Press PR', '110 kg Bench Press PR', '120 kg Bench Press PR',
      '140 kg Squat PR', '170 kg Squat PR', 'First Muscle-up', 'First Dragon Flag',
    ]) {
      expect(markup).toContain(`aria-label="Watch ${title}"`)
    }
    expect(markup).toContain('bench-press-poster.webp')
    expect(markup).not.toContain('<video')
  })

  it('retains the hobby and scroll position on restore and resets both on close', () => {
    store().open('life', area, { hobbyId: 'maimai' })
    store().updateLife({ scrollTop: 180 })
    store().minimize('life')
    store().open('life', area)
    expect(store().windows[0]).toMatchObject({ life: { hobbyId: 'maimai', scrollTop: 180 }, minimized: false })

    store().close('life')
    store().open('life', area)
    expect(store().windows[0].life).toEqual({ scrollTop: 0 })
    expect(renderLife()).toContain('Life outside of code.')
  })

  it('restores and retargets the existing window for a deep link, keeping its geometry', () => {
    store().open('life', area, { hobbyId: 'fitness' })
    const rect = { x: 65, y: 50, width: 700, height: 560 }
    store().move('life', rect)
    store().updateLife({ scrollTop: 120 })
    store().minimize('life')
    store().open('about', area)
    store().open('life', area, { hobbyId: 'travel' })

    expect(activeWindow(store().windows)).toBe('life')
    expect(store().windows.filter(window => window.id === 'life')).toEqual([
      expect.objectContaining({ rect, minimized: false, life: { hobbyId: 'travel', scrollTop: 0 } }),
    ])
    expect(renderLife()).toContain('>Travel</h1>')
  })
})
