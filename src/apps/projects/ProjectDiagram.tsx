import { ArrowDown, ArrowRight } from 'lucide-react'
import { useId, useState } from 'react'
import type { DiagramNode, ProjectDiagram as Diagram } from '../../content/projectTypes'

export function ProjectDiagram({ diagram }: { diagram: Diagram }) {
  const id = useId()
  const nodes = [...diagram.stages.flatMap(stage => stage.nodes), ...(diagram.branches?.map(branch => branch.node) ?? [])]
  const [selectedId, setSelectedId] = useState(nodes[0]?.id)
  const selected = nodes.find(node => node.id === selectedId)

  function nodeButton(node: DiagramNode) {
    return <>
      <button type="button" className="project-diagram-node" aria-pressed={node.id === selectedId}
        aria-controls={`${id}-description`} onClick={() => setSelectedId(node.id)} onFocus={() => setSelectedId(node.id)}>
        {node.label}
      </button>
      {node.id === selectedId && <p className="project-diagram-node-note" aria-hidden="true">{node.description}</p>}
    </>
  }

  return <figure className="project-diagram" aria-labelledby={`${id}-title`}>
    <figcaption>
      <p className="project-diagram-title" id={`${id}-title`}>{diagram.title}</p>
      <p>{diagram.description}</p>
    </figcaption>
    <div className="project-diagram-description" id={`${id}-description`} aria-live="polite" aria-atomic="true">
      {selected && <><strong>{selected.label}</strong><p>{selected.description}</p></>}
    </div>
    <ol className="project-diagram-flow" role="list">
      {diagram.stages.map(stage => <li className="project-diagram-step" key={stage.label}>
        <div className="project-diagram-stage">
          <p>{stage.label}</p>
          <ol role="list">
            {stage.nodes.map(node => <li key={node.id}>
              {nodeButton(node)}
              {node.connection && <span className="project-diagram-inline"><ArrowDown size={13} aria-hidden="true" />{node.connection}</span>}
            </li>)}
          </ol>
        </div>
        {stage.connection && <span className="project-diagram-between"><ArrowRight size={15} aria-hidden="true" />{stage.connection}</span>}
      </li>)}
    </ol>
    {diagram.branches && <ul className="project-diagram-branches" role="list">
      {diagram.branches.map(branch => <li className="project-diagram-stage" key={branch.node.id}>
        <p>{branch.label}</p>
        {nodeButton(branch.node)}
        <p className="project-diagram-branch-connection">{branch.connection}</p>
      </li>)}
    </ul>}
  </figure>
}
