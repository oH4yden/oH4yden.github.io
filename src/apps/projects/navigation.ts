import type { ProjectId } from '../../content/projects'

export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Featured' },
  { id: 'academic', label: 'Academic' },
  { id: 'personal', label: 'Personal' },
] as const

export type ProjectFilter = (typeof projectFilters)[number]['id']
export type ProjectView = 'grid' | 'list'

export interface ProjectsNavigation {
  filter: ProjectFilter
  view: ProjectView
  projectId?: ProjectId
  sectionId?: string
}

export const defaultProjectsNavigation: ProjectsNavigation = { filter: 'all', view: 'grid' }
