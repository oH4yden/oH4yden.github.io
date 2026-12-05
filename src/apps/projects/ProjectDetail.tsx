import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useId, useRef, type KeyboardEvent, type Ref } from 'react'
import type { Project, ProjectBlock, ProjectFact, ProjectLink } from '../../content/projectTypes'
import { ProjectDiagram } from './ProjectDiagram'
import { ProjectGallery } from './ProjectGallery'

function Facts({ items }: { items: readonly ProjectFact[] }) {
  return <dl className="project-facts">
    {items.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
}

function Links({ links }: { links: readonly ProjectLink[] }) {
  return <ul className="project-links" role="list">
    {links.map(({ label, href }) => <li key={href}><a href={href}>{label}<ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
  </ul>
}

function BlockBody({ block }: { block: ProjectBlock }) {
  switch (block.type) {
    case 'text': return block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)
    case 'list': return <ul className="project-bullets">{block.items.map(item => <li key={item}>{item}</li>)}</ul>
    case 'facts': return <Facts items={block.items} />
    case 'diagram': return <ProjectDiagram diagram={block.diagram} />
    case 'gallery': return <ProjectGallery images={block.images} emptyMessage={block.emptyMessage} />
    case 'links': return <Links links={block.links} />
  }
}

function DetailBlock({ block, Heading }: { block: ProjectBlock; Heading: 'h2' | 'h3' }) {
  if (block.type === 'gallery' && !block.images.length && !block.emptyMessage) return null
  if (block.type === 'links' && !block.links.length) return null

  return <div className="project-detail-block">
    {block.heading && <Heading className="project-block-heading">{block.heading}</Heading>}
    <BlockBody block={block} />
  </div>
}

export function ProjectDetail({ project, sectionId, heading, onBack, onSection }: {
  project: Project
  sectionId?: string
  heading: Ref<HTMLHeadingElement>
  onBack: () => void
  onSection: (id: string) => void
}) {
  const id = useId()
  const sections = project.sections
  const section = sections.find(item => item.id === sectionId) ?? sections[0]
  const tabs = useRef(new Map<string, HTMLButtonElement>())

  function moveTab(event: KeyboardEvent, index: number) {
    let next: number
    switch (event.key) {
      case 'Home': next = 0; break
      case 'End': next = sections.length - 1; break
      case 'ArrowLeft': next = (index - 1 + sections.length) % sections.length; break
      case 'ArrowRight': next = (index + 1) % sections.length; break
      default: return
    }
    event.preventDefault()
    const target = sections[next].id
    onSection(target)
    tabs.current.get(target)?.focus()
  }

  return <article className="project-detail" data-project-detail={project.id}>
    <button type="button" className="project-back" onClick={onBack}><ArrowLeft size={17} aria-hidden="true" />Back to library</button>
    <header className="project-detail-header">
      <h1 ref={heading} tabIndex={-1}>{project.name}</h1>
      <p className="project-entry-meta">{project.category} · {project.year} · {project.status}</p>
      {project.links?.length ? <Links links={project.links} /> : null}
    </header>
    <div className="project-section-tabs" role="tablist" aria-label="Project sections">
      {sections.map((item, index) => <button type="button" role="tab" key={item.id}
        ref={element => { if (element) tabs.current.set(item.id, element); else tabs.current.delete(item.id) }}
        id={`${id}-${item.id}-tab`} aria-controls={`${id}-${item.id}-panel`} aria-selected={item === section}
        tabIndex={item === section ? 0 : -1} onClick={() => onSection(item.id)} onKeyDown={event => moveTab(event, index)}>{item.label}</button>)}
    </div>
    {sections.map((item, index) => <section key={item.id} className="project-tab-panel" tabIndex={0} role="tabpanel"
      id={`${id}-${item.id}-panel`} aria-labelledby={`${id}-${item.id}-tab`} hidden={item !== section}>
      {item === section && <>
        {item.id !== 'overview' && <h2>{item.label}</h2>}
        {index === 0 && <div className="project-detail-intro">
          <p>{project.description}</p>
          {project.metadata?.length ? <Facts items={project.metadata} /> : null}
        </div>}
        {item.blocks.map((block, blockIndex) => <DetailBlock key={blockIndex} block={block}
          Heading={item.id === 'overview' ? 'h2' : 'h3'} />)}
      </>}
    </section>)}
  </article>
}
