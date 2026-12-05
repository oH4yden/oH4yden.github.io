export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectFact {
  label: string
  value: string
}

export interface DiagramNode {
  id: string
  label: string
  description: string
  connection?: string
}

export interface ProjectDiagram {
  title: string
  description: string
  stages: readonly {
    label: string
    nodes: readonly DiagramNode[]
    connection?: string
  }[]
  branches?: readonly { label: string; connection: string; node: DiagramNode }[]
}

export type ProjectBlock = { heading?: string } & (
  | { type: 'text'; paragraphs: readonly string[] }
  | { type: 'list'; items: readonly string[] }
  | { type: 'facts'; items: readonly ProjectFact[] }
  | { type: 'diagram'; diagram: ProjectDiagram }
  | { type: 'gallery'; images: readonly ProjectImage[]; emptyMessage?: string }
  | { type: 'links'; links: readonly ProjectLink[] }
)

export interface ProjectSection {
  id: string
  label: string
  blocks: readonly ProjectBlock[]
}

export interface Project {
  id: string
  name: string
  folderColor: string
  summary: string
  description: string
  year: number
  category: 'Academic' | 'Personal'
  featured: boolean
  status: string
  technologies: readonly string[]
  metadata?: readonly ProjectFact[]
  links?: readonly ProjectLink[]
  sections: readonly [ProjectSection, ...ProjectSection[]]
}
