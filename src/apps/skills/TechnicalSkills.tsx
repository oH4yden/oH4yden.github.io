import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { BookOpen, Braces, ChartNoAxesCombined, ChevronRight, Cloud, Database, PanelsTopLeft, Terminal, FileText } from 'lucide-react'
import { profile } from '../../content/profile'
import { projects, type ProjectReference } from '../../content/projects'
import { skillCategories, skillsProfile, type SkillCategory, type SkillsSectionId } from '../../content/skills'
import { useWindows } from '../../state/windows'
import { AppIcon } from '../../ui/AppIcon'
import { apps, type AppProps, type OpenApp } from '../registry'

const sections = [{ id: 'overview', label: 'Overview' } as const, ...skillCategories]
const sectionIcons = {
  overview: FileText,
  cloud: Cloud,
  databases: Database,
  programming: Braces,
  web: PanelsTopLeft,
  'machine-learning': ChartNoAxesCombined,
  tools: Terminal,
  learning: BookOpen,
}

function ProjectReferences({ references, open, folders = false }: {
  references: readonly ProjectReference[]; open: OpenApp; folders?: boolean
}) {
  return <ul className={folders ? 'skills-project-list' : 'skills-evidence-list'} role="list">
    {references.map(reference => {
      const project = projects.find(item => item.id === reference.projectId)
      if (!project) return null
      const target = project.sections.find(section => section.id === reference.sectionId)
      return <li key={`${project.id}-${target?.id ?? ''}`}>
        <button type="button" className="skills-project-reference" data-project={project.id} data-section={target?.id}
          onClick={() => open('projects', reference)}>
          {folders && <AppIcon app={apps.projects} size={24} folderColor={project.folderColor} />}
          <span>{project.name}{target && <span className="skills-reference-section"> · {target.label}</span>}</span>
          {folders && <ChevronRight size={15} aria-hidden="true" />}
        </button>
      </li>
    })}
  </ul>
}

function Overview({ open }: { open: OpenApp }) {
  return <>
    <header className="skills-profile">
      <h1>Technical Skills</h1>
      <p className="skills-qualification">{profile.role} <span aria-hidden="true">·</span> {profile.university}</p>
      <p>{skillsProfile.summary}</p>
      <p>{skillsProfile.interests}</p>
    </header>
    <section className="skills-core">
      <h2>Core technologies</h2>
      <ul className="skills-core-technologies" role="list">
        {skillsProfile.coreTechnologies.map(technology => <li key={technology}>{technology}</li>)}
      </ul>
    </section>
    <h2 className="skills-project-heading">Project experience</h2>
    <ProjectReferences references={skillsProfile.projectReferences} open={open} folders />
  </>
}

function SkillCategoryView({ category, open }: { category: SkillCategory; open: OpenApp }) {
  return <>
    <h1>{category.label}</h1>
    <p className="skills-category-description">{category.description}</p>
    <dl className="skills-inventory">
      {category.skills.map(skill => <div key={skill.id} data-skill={skill.id}>
        <dt>{skill.name}</dt>
        <dd>
          <p>{skill.description}</p>
          {skill.context && <p className="skills-context">{skill.context}</p>}
          {skill.projectReferences?.length ? <ProjectReferences references={skill.projectReferences} open={open} /> : null}
        </dd>
      </div>)}
    </dl>
  </>
}

export function TechnicalSkills({ window, mobile, open }: AppProps) {
  const section = window.skillsSection ?? 'overview'
  const select = useWindows(state => state.selectSkillsSection)
  const id = useId()
  const layout = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const tabs = useRef<Partial<Record<SkillsSectionId, HTMLButtonElement | null>>>({})
  const [narrow, setNarrow] = useState(false)
  const compact = mobile || narrow

  useLayoutEffect(() => {
    const element = layout.current
    if (!element) return
    const update = () => setNarrow(element.clientWidth < 640)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => { if (scroll.current) scroll.current.scrollTop = 0 }, [section])

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'Home': next = 0; break
      case 'End': next = sections.length - 1; break
      case 'ArrowUp': next = (index - 1 + sections.length) % sections.length; break
      case 'ArrowDown': next = (index + 1) % sections.length; break
      default: return
    }
    event.preventDefault()
    const target = sections[next].id
    select(target)
    tabs.current[target]?.focus()
  }

  return <div className="skills-app" data-compact={compact} ref={layout}>
    {compact ? <label className="skills-picker">
      <span className="sr-only">Skills category</span>
      <select value={section} onChange={event => {
        const target = sections.find(item => item.id === event.target.value)
        if (target) select(target.id)
      }}>
        {sections.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
    </label> : <div className="skills-tabs" role="tablist" aria-label="Skills categories" aria-orientation="vertical">
      {sections.map((item, index) => {
        const Icon = sectionIcons[item.id]
        return <button key={item.id} ref={element => { tabs.current[item.id] = element }} type="button" role="tab"
          id={`${id}-${item.id}-tab`} aria-selected={section === item.id} aria-controls={`${id}-${item.id}-panel`}
          tabIndex={section === item.id ? 0 : -1} onClick={() => select(item.id)} onKeyDown={event => moveTab(event, index)}>
          <Icon size={17} aria-hidden="true" />{item.label}
        </button>
      })}
    </div>}
    <div className="skills-scroll" ref={scroll}>
      {sections.map(item => <section key={item.id} className="skills-panel" id={`${id}-${item.id}-panel`}
        role={compact ? undefined : 'tabpanel'} aria-labelledby={compact ? undefined : `${id}-${item.id}-tab`}
        hidden={section !== item.id} tabIndex={0}>
        {section === item.id && (item.id === 'overview' ? <Overview open={open} /> : <SkillCategoryView category={item} open={open} />)}
      </section>)}
    </div>
  </div>
}
