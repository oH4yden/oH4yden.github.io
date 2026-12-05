import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { ProjectDetail } from '../src/apps/projects/ProjectDetail'
import { apps } from '../src/apps/registry'
import type { Project } from '../src/content/projectTypes'
import { projects } from '../src/content/projects'
import { useWindows } from '../src/state/windows'

const area = { width: 1350, height: 850 }
const store = useWindows.getState

function renderProjects() {
  const app = apps.projects
  const window = store().windows.find(entry => entry.id === 'projects')!
  return renderToStaticMarkup(<app.component app={app} window={window} mobile={false} open={() => {}} />)
}

describe('Projects', () => {
  beforeEach(() => useWindows.setState({ windows: [] }))

  it('opens the library with all four approved projects in grid mode', () => {
    store().open('projects', area)

    const markup = renderProjects()
    expect(markup).toContain('data-view="grid"')
    expect(markup).toContain('4 projects')
    expect([...markup.matchAll(/data-project-entry="([^"]+)"/g)].map(match => match[1])).toEqual([
      'acca', 'haydenos', 'movie-roll-bot', 'naive-bayes-text-classifier',
    ])
    expect(new Set(projects.map(project => project.folderColor)).size).toBe(projects.length)
    for (const project of projects) expect(markup).toContain(`--folder-front:${project.folderColor}`)
  })

  it.each([
    ['featured', ['acca']],
    ['academic', ['acca', 'naive-bayes-text-classifier']],
    ['personal', ['haydenos', 'movie-roll-bot']],
  ] as const)('filters the %s library while using list mode', (filter, ids) => {
    store().open('projects', area)
    store().updateProjects({ filter, view: 'list' })

    const markup = renderProjects()
    expect(markup).toContain('data-view="list"')
    expect(markup).toContain(ids.length === 1 ? '1 project</p>' : '2 projects</p>')
    expect([...markup.matchAll(/data-project-entry="([^"]+)"/g)].map(match => match[1])).toEqual(ids)
  })

  it('opens an ACCA shortcut directly and remembers the library when returning', () => {
    store().open('projects', area)
    store().updateProjects({ filter: 'personal', view: 'list' })
    store().open('projects', area, { projectId: 'acca' })

    expect(renderProjects()).toContain('<h1')
    expect(renderProjects()).toContain('data-project-detail="acca"')
    expect(renderProjects()).toContain('Back to library')
    expect(renderProjects()).toContain('>Database</button>')

    store().updateProjects({ projectId: undefined, sectionId: undefined })
    expect(renderProjects()).toContain('data-project-entry="haydenos"')
    expect(renderProjects()).toContain('data-view="list"')
  })

  it('restores the current project and section after minimising, and resets on close', () => {
    store().open('projects', area, { projectId: 'acca' })
    store().updateProjects({ sectionId: 'database' })
    store().minimize('projects')
    store().open('projects', area)

    expect(store().windows[0].projects).toMatchObject({ projectId: 'acca', sectionId: 'database' })
    expect(renderProjects()).toContain('conceptual')

    store().close('projects')
    store().open('projects', area)
    expect(renderProjects()).toContain('4 projects')
  })

  it('renders the HaydenOS sections and repository link without a Database tab', () => {
    store().open('projects', area, { projectId: 'haydenos' })

    const markup = renderProjects()
    expect(markup).toContain('data-project-detail="haydenos"')
    expect(markup).toContain('href="https://github.com/oH4yden/oH4yden.github.io"')
    expect(markup).toContain('>Overview</button>')
    expect(markup).not.toMatch(/<h2\b[^>]*>Overview<\/h2>/)
    expect(markup).toMatch(/<h2\b[^>]*>Why I built it<\/h2>/)
    expect(markup).not.toContain('>Database</button>')
  })

  it('shows a truthful empty gallery and no external links for ACCA', () => {
    store().open('projects', area, { projectId: 'acca' })
    store().updateProjects({ sectionId: 'gallery' })

    const markup = renderProjects()
    expect(markup).toContain('No screenshots')
    expect(markup).not.toContain('<img')
    expect(markup).not.toContain('<a href=')
  })

  it('renders Movie Roll Bot commands and the public repository link', () => {
    store().open('projects', area, { projectId: 'movie-roll-bot' })
    store().updateProjects({ sectionId: 'commands' })

    const markup = renderProjects()
    expect(markup).toContain('href="https://github.com/oH4yden/movie-roll-bot"')
    expect(markup).toContain('<dt>$roll</dt>')
    expect(markup).toContain('$likes @user')
    expect(markup).toContain('$unlike &lt;number&gt;')
    expect(markup).not.toContain('>Database</button>')
  })

  it('renders the classifier methodology and its recorded validation results', () => {
    store().open('projects', area, { projectId: 'naive-bayes-text-classifier' })
    store().updateProjects({ sectionId: 'results' })

    const markup = renderProjects()
    expect(markup).toContain('href="https://github.com/oH4yden/naive-bayes-text-classifier"')
    expect(markup).toContain('>Methodology</button>')
    expect(markup).toContain('Validation accuracy')
    for (const result of ['54.8%', '94.9%', '92.3%', '95.8%']) expect(markup).toContain(result)
    expect(markup).not.toContain('>Gallery</button>')
  })

  it('renders custom detail sections supplied by a project without shared default tabs', () => {
    const project: Project = {
      id: 'example', name: 'Example', folderColor: '#a1badf', summary: 'Example summary', description: 'Example description',
      year: 2026, category: 'Academic', featured: false, status: 'Complete', technologies: [],
      sections: [
        { id: 'method', label: 'Methodology', blocks: [{ type: 'text', paragraphs: ['How it was evaluated.'] }] },
        { id: 'results', label: 'Results', blocks: [{ type: 'facts', items: [{ label: 'Metric', value: 'Example result' }] }] },
      ],
    }
    const markup = renderToStaticMarkup(<ProjectDetail project={project} sectionId="results" heading={null}
      onBack={() => {}} onSection={() => {}} />)

    expect(markup).toContain('>Methodology</button>')
    expect(markup).toContain('>Results</button>')
    expect(markup).toContain('<dd>Example result</dd>')
    expect(markup).not.toContain('>Architecture</button>')
  })
})
