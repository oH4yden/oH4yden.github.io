import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { appList, apps } from '../src/apps/registry'
import { useWindows } from '../src/state/windows'

const area = { width: 1350, height: 850 }
const store = useWindows.getState

function renderSkills(mobile = false) {
  const app = apps.skills
  const window = store().windows.find(entry => entry.id === app.id)!
  return renderToStaticMarkup(<app.component app={app} window={window} mobile={mobile} open={() => {}} />)
}

describe('Technical Skills', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('registers the app and opens its evidence-based overview', () => {
    expect(appList).toContain(apps.skills)
    const shortcutIds = appList.filter(app => app.shortcut).map(app => app.id)
    const skillsIndex = shortcutIds.indexOf('skills')
    expect(shortcutIds.slice(skillsIndex - 1, skillsIndex + 2)).toEqual(['projects', 'skills', 'life'])
    expect(shortcutIds).not.toContain('resume')
    store().open('skills', area)

    const markup = renderSkills()
    expect(markup).toContain('<h1>Technical Skills</h1>')
    expect(markup).toContain('University of Auckland')
    const coreTechnologies = markup.match(/<ul class="skills-core-technologies"[^>]*>(.*?)<\/ul>/)?.[1] ?? ''
    expect([...coreTechnologies.matchAll(/<li>([^<]+)<\/li>/g)].map(match => match[1])).toEqual([
      'PostgreSQL', 'AWS', 'Python', 'SQL', 'TypeScript', 'Git', 'Prisma ORM',
    ])
    expect(markup.indexOf('Core technologies')).toBeLessThan(markup.indexOf('Project experience'))
    expect(markup.match(/role="tab"/g)).toHaveLength(8)
    expect([...markup.matchAll(/class="skills-project-reference" data-project="([^"]+)"/g)].map(match => match[1])).toEqual([
      'acca', 'haydenos', 'movie-roll-bot', 'naive-bayes-text-classifier',
    ])
  })

  it('retains a skills category across minimise and restore and resets it on close', () => {
    store().open('skills', area)
    store().selectSkillsSection('cloud')
    store().minimize('skills')
    store().open('skills', area)

    expect(renderSkills()).toContain('<h1>Cloud &amp; Infrastructure</h1>')
    expect(renderSkills()).toContain('Amazon RDS')
    expect(renderSkills(true)).toContain('class="skills-picker"')
    expect(renderSkills(true)).toContain('value="cloud" selected=""')

    store().close('skills')
    store().open('skills', area)
    expect(renderSkills()).toContain('<h1>Technical Skills</h1>')
  })

  it('renders source-specific machine learning references and separates scikit-learn from the model', () => {
    store().open('skills', area)
    store().selectSkillsSection('machine-learning')

    const markup = renderSkills()
    expect(markup).toContain('Multinomial Naive Bayes')
    expect(markup).toContain('scikit-learn')
    for (const section of ['methodology', 'implementation', 'results']) {
      expect(markup).toContain(`data-project="naive-bayes-text-classifier" data-section="${section}"`)
    }
  })

  it('opens an evidence section in Projects and retains the library state on subsequent launches', () => {
    store().open('projects', area, { projectId: 'naive-bayes-text-classifier', sectionId: 'results' })
    expect(store().windows[0].projects).toMatchObject({ projectId: 'naive-bayes-text-classifier', sectionId: 'results' })

    store().updateProjects({ filter: 'academic', view: 'list' })
    store().minimize('projects')
    store().open('projects', area, { projectId: 'acca', sectionId: 'database' })
    expect(store().windows[0]).toMatchObject({ minimized: false, projects: {
      projectId: 'acca', sectionId: 'database', filter: 'academic', view: 'list',
    } })

    store().open('projects', area)
    expect(store().windows[0].projects?.sectionId).toBe('database')
    store().open('projects', area, { projectId: 'acca' })
    expect(store().windows[0].projects?.sectionId).toBeUndefined()
  })
})
