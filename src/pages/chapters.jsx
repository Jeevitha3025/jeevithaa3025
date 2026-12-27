import { victories, leadership, skills, nextChapter } from '../data/content.js'
import { WaxSeal, PhotoSlot, HoverNote, PressedFlower, Stamp, Sprig } from '../components/Decorations.jsx'
import { ChapterHead, Ext } from './shared.jsx'

const Proof = ({ item, children }) =>
  item.url ? <Ext href={item.url} className="award-link">{children}<i>view certificate ↗</i></Ext> : <span className="award-link">{children}</span>

export function Victories() {
  return (
    <>
      <ChapterHead id="victories" />
      <p className="lead-line" data-reveal>Four-time National Hackathon Winner <small>(100+ teams)</small></p>
      <ul className="awards">
        {victories.wins.map((w) => (
          <li key={w.name} data-reveal>
            <Proof item={w}><WaxSeal label="1st" /><b>{w.name}</b><small>Winner · {w.year}</small></Proof>
          </li>
        ))}
      </ul>
      <ul className="ribbons">
        {victories.placed.map((p) => (
          <li key={p.name} data-reveal>
            <span className="rosette" aria-hidden="true">✿</span>
            <Proof item={p}><b>{p.name}</b><small>{p.year}</small></Proof>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Certificates() {
  return (
    <>
      <header className="sub-head" data-reveal>
        <h3>Certificates, filed carefully</h3>
        <HoverNote note="every linked page opens the real certificate">
          <Stamp top="VERIFIED" bottom="on Drive" tone="rose" />
        </HoverNote>
      </header>
      <ul className="certs">
        {victories.certs.map((c) => (
          <li key={c.name} data-reveal><Ext href={c.url} className="cert">{c.name} <span>↗</span></Ext></li>
        ))}
      </ul>
      <p className="eyebrow" data-reveal>Also in the drawer</p>
      <ul className="papers">
        {victories.papers.map((c) => (
          <li key={c.name} data-reveal><Ext href={c.url}>{c.name} ↗</Ext></li>
        ))}
      </ul>
      <PhotoSlot name="victory" caption="a winning moment" className="strip" tilt={-1.5} />
    </>
  )
}

export function Cadets() {
  return (
    <>
      <ChapterHead id="people" />
      <h3 data-reveal>{leadership.ncc.title}</h3>
      <p className="prose" data-reveal>{leadership.ncc.text}</p>
      <PhotoSlot name="ncc" caption="in uniform" className="tall" />
      <HoverNote note="50+ cadets, one drumbeat" className="stamp-corner low">
        <Stamp top="CSUO" bottom="N C C" />
      </HoverNote>
    </>
  )
}

export function Stage() {
  return (
    <>
      <h3 data-reveal>{leadership.stage.title}</h3>
      <p className="prose" data-reveal>{leadership.stage.text}</p>
      <PhotoSlot name="stage" caption="on stage" className="tall" tilt={1.5} />
      <h3 data-reveal>{leadership.sprint.title}</h3>
      <p className="prose" data-reveal>{leadership.sprint.text}</p>
      <Sprig className="end-sprig" />
    </>
  )
}

const SkillGroups = ({ groups }) =>
  groups.map((g) => (
    <section key={g.label} className="skill-group" data-reveal>
      <h4>{g.label}</h4>
      <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
      {g.note && <p className="hand">{g.note}</p>}
    </section>
  ))

export function ToolsOne() {
  return (
    <>
      <ChapterHead id="tools" />
      <SkillGroups groups={skills.slice(0, 3)} />
    </>
  )
}

export function ToolsTwo() {
  return (
    <>
      <SkillGroups groups={skills.slice(3)} />
    </>
  )
}

export function Aspirations() {
  return (
    <>
      <ChapterHead id="next" />
      {nextChapter.paragraphs.map((p, i) => (
        <p key={p} className={i === 0 ? 'italic-lead' : 'prose'} data-reveal>{p}</p>
      ))}
    </>
  )
}

export function ToBeContinued({ goToChapter }) {
  return (
    <div className="page-center">
      <p className="eyebrow" data-reveal>Wanted, for the next pages</p>
      <ul className="wishes">
        {nextChapter.wishes.map((w) => <li key={w} data-reveal>{w}</li>)}
      </ul>
      <HoverNote note="pick a wildflower, start a story" side="below">
        <PressedFlower size={70} hue="#c7a45a" />
      </HoverNote>
      <div className="ruled" aria-hidden="true" data-reveal>
        <span className="hand">to be continued…</span>
      </div>
      <button type="button" className="btn-ink filled" onClick={() => goToChapter('contact')} data-reveal>
        Help write the next page
      </button>
    </div>
  )
}
