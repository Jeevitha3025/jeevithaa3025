import { BookOpen, Github, ExternalLink } from './Icons.jsx'
import { ProjectArt } from './Decorations.jsx'
import { Ext } from '../pages/shared.jsx'

export const ProjectLinks = ({ project }) => (
  <div className="project-links">
    {project.live && (
      <Ext href={project.live} className="btn-ink filled"><ExternalLink size={14} /> Live demo</Ext>
    )}
    <Ext href={project.github} className="btn-ink"><Github size={14} /> GitHub</Ext>
  </div>
)

// One project, laid out as an illustrated page of the book.
export default function ProjectSpread({ project, figure, onOpen }) {
  return (
    <article className="project">
      <figure className="plate" data-reveal>
        <ProjectArt id={project.id} />
        <figcaption>fig. {figure}</figcaption>
      </figure>
      <header data-reveal>
        <h3>{project.name}</h3>
        <p className="eyebrow">{project.kind}</p>
      </header>
      <p className="prose" data-reveal>{project.short}</p>
      <p className="problem" data-reveal><span>The knot:</span> {project.problem}</p>
      <ul className="tags" data-reveal>
        {project.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <ul className="leaf-list highlights" data-reveal>
        {project.features.slice(0, 3).map((x) => <li key={x}>{x}</li>)}
      </ul>
      <div className="project-foot" data-reveal>
        <button type="button" className="btn-ink unfold" onClick={onOpen}>
          <BookOpen size={14} /> Unfold the insert
        </button>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
