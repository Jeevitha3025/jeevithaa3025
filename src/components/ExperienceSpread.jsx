import { experience } from '../data/content.js'
import { Stamp, PhotoSlot, HoverNote, Sprig } from './Decorations.jsx'
import { ChapterHead } from '../pages/shared.jsx'

const Milestone = ({ job }) => (
  <article className="milestone">
    <header data-reveal>
      <p className="eyebrow">{job.when}</p>
      <h3>{job.role}</h3>
      <p className="org">{job.org}</p>
    </header>
    <ul className="leaf-list">
      {job.points.map((p) => <li key={p} data-reveal>{p}</li>)}
    </ul>
  </article>
)

export function CurrentAdventure() {
  return (
    <>
      <ChapterHead id="experience" />
      <HoverNote note="the current adventure, still unfolding" className="stamp-corner">
        <Stamp top="NOW" bottom="2026" tone="rose" />
      </HoverNote>
      <Milestone job={experience.moxo} />
      <PhotoSlot name="moxo" caption="at Moxo" className="strip" tilt={1} />
    </>
  )
}

export function EarlierAdventures() {
  return (
    <>
      <header className="sub-head" data-reveal>
        <h3>Where the trail began</h3>
        <Stamp top="2024" bottom="ECLEARNIX" />
      </header>
      <div className="trail">
        {experience.earlier.map((job) => <Milestone key={job.role} job={job} />)}
      </div>
      <Sprig className="end-sprig" flip />
    </>
  )
}
