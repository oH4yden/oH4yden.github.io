import { useId, useLayoutEffect, useRef } from 'react'
import { FolderClosed, FolderHeart, GraduationCap, LayoutGrid, List, Star } from 'lucide-react'
import { projects, type ProjectId } from '../../content/projects'
import { useWindows } from '../../state/windows'
import { AppIcon } from '../../ui/AppIcon'
import type { AppProps } from '../registry'
import { defaultProjectsNavigation, projectFilters, type ProjectFilter } from './navigation'
import { ProjectDetail } from './ProjectDetail'

const filterIcons = { all: FolderClosed, featured: Star, academic: GraduationCap, personal: FolderHeart }

export function Projects({ app, window }: AppProps) {
  const navigation = window.projects ?? defaultProjectsNavigation
  const { filter, view, projectId, sectionId } = navigation
  const updateProjects = useWindows(state => state.updateProjects)
  const libraryId = useId()
  const project = projects.find(item => item.id === projectId)
  const filtered = projects.filter(item => filter === 'all' || (filter === 'featured' ? item.featured : item.category.toLowerCase() === filter))
  const heading = useRef<HTMLHeadingElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const focusHeading = useRef(false)

  useLayoutEffect(() => {
    if (!scroll.current) return
    if (!sectionId) scroll.current.scrollTop = 0
    else scroll.current.querySelector('[role=tab][aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
  }, [filter, projectId, sectionId])
  useLayoutEffect(() => {
    if (!focusHeading.current) return
    focusHeading.current = false
    if (scroll.current) scroll.current.scrollTop = 0
    heading.current?.focus({ preventScroll: true })
  })

  function openProject(id: ProjectId) {
    focusHeading.current = true
    updateProjects({ projectId: id, sectionId: undefined })
  }

  function openLibrary(category: ProjectFilter = filter) {
    focusHeading.current = Boolean(project)
    updateProjects({ filter: category, projectId: undefined, sectionId: undefined })
  }

  return <div className="projects-app">
    <nav className="project-sidebar" aria-label="Projects navigation">
      <p className="project-sidebar-label">Library</p>
      <div className="project-categories">
        {projectFilters.map(({ id, label }) => {
          const Icon = filterIcons[id]
          return <button key={id} type="button" aria-pressed={!project && filter === id} onClick={() => openLibrary(id)}>
            <Icon size={17} aria-hidden="true" />{label}
          </button>
        })}
      </div>
      <div className="project-shortcuts">
        <p className="project-sidebar-label">Projects</p>
        {projects.map(item => <button key={item.id} type="button" aria-current={projectId === item.id ? 'page' : undefined}
          onClick={() => openProject(item.id)}><AppIcon app={app} size={20} folderColor={item.folderColor} />{item.name}</button>)}
      </div>
      <select className="project-jump" aria-label="Jump to project" value={project?.id ?? ''} onChange={event => {
        const item = projects.find(entry => entry.id === event.target.value)
        if (item) openProject(item.id)
        else openLibrary()
      }}>
        <option value="">Jump to project</option>
        {projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
    </nav>
    <div className="project-scroll" tabIndex={0} aria-label="Project content" role="region" ref={scroll}>
      {project ? <ProjectDetail key={project.id} project={project} sectionId={sectionId} heading={heading}
        onBack={() => openLibrary()} onSection={id => updateProjects({ sectionId: id })} /> : <div className="project-library">
        <header className="project-library-header">
          <div>
            <h1 ref={heading} tabIndex={-1}>Projects</h1>
            <p role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
          </div>
          <div className="project-view-toggle" role="group" aria-label="Project view">
            <button type="button" aria-label="Grid view" title="Grid view" aria-pressed={view === 'grid'}
              onClick={() => updateProjects({ view: 'grid' })}><LayoutGrid size={17} aria-hidden="true" /></button>
            <button type="button" aria-label="List view" title="List view" aria-pressed={view === 'list'}
              onClick={() => updateProjects({ view: 'list' })}><List size={17} aria-hidden="true" /></button>
          </div>
        </header>
        {filtered.length === 0 ? <p className="project-library-empty">No projects in this category.</p> :
          <ul className="project-entries" data-view={view} role="list">
            {filtered.map(item => <li key={item.id}>
              <button type="button" className="project-entry" data-project-entry={item.id} onClick={() => openProject(item.id)}
                aria-labelledby={`${libraryId}-${item.id}-name`} aria-describedby={`${libraryId}-${item.id}-summary`}>
                <AppIcon app={app} size={42} folderColor={item.folderColor} />
                <span className="project-entry-copy">
                  <strong id={`${libraryId}-${item.id}-name`}>{item.name}</strong>
                  <span className="project-entry-meta">{item.category} · {item.year}</span>
                  <span className="project-entry-summary" id={`${libraryId}-${item.id}-summary`}>{item.summary}</span>
                  {item.technologies.length > 0 && <span className="project-entry-stack">{item.technologies.join(' · ')}</span>}
                  <span className="project-entry-status">{item.status}</span>
                </span>
              </button>
            </li>)}
          </ul>}
      </div>}
    </div>
  </div>
}
