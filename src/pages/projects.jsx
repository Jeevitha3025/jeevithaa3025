import { projects, sketches } from '../data/content.js'
import { ProjectArt, PressedFlower } from '../components/Decorations.jsx'
import { ChapterHead, Ext } from './shared.jsx'
import ProjectSpread from '../components/ProjectSpread.jsx'

export function ProjectIndex({ openProject }) {
  return (
    <>
      <ChapterHead id="projects" />
      <p className="prose" data-reveal>Some ideas stayed scribbles. These ones grew roots. Open any specimen to read its full insert.</p>
      <div className="specimens">
        {projects.map((p, i) => (
          <button key={p.id} type="button" className="specimen" onClick={() => openProject(p.id)} data-reveal>
            <ProjectArt id={p.id} />
            <span><small>fig. {i + 1}</small>{p.name}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export function Sketches() {
  return (
    <>
      <header className="sub-head" data-reveal>
        <h3>Smaller sketches</h3>
        <span className="hand">from the back of the notebook</span>
      </header>
      <ul className="sketches">
        {sketches.map((s) => (
          <li key={s.name} data-reveal>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
            {s.link && <Ext href={s.link}>{s.link2 ? 'MySQL code ↗' : 'Code on GitHub ↗'}</Ext>}
            {s.link2 && <> · <Ext href={s.link2}>MongoDB code ↗</Ext></>}
          </li>
        ))}
      </ul>
      <PressedFlower hue="#c7a45a" className="corner-flower" />
    </>
  )
}

export const projectPage = (project, index) =>
  function Page({ openProject }) {
    return <ProjectSpread project={project} figure={index + 1} onOpen={() => openProject(project.id)} />
  }
