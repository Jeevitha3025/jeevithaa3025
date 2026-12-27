import { author, chapters, about } from '../data/content.js'
import { PressedFlower, Sprig, Rule, HoverNote, PhotoSlot } from '../components/Decorations.jsx'
import { ChapterHead } from './shared.jsx'

export function Frontispiece() {
  return (
    <div className="page-center">
      <p className="eyebrow" data-reveal>Ex libris</p>
      <HoverNote note="grown, one leaf at a time" side="below">
        <img className="front-logo" src="/art/logo.webp" alt="JA monogram" />
      </HoverNote>
      <h2 className="display" data-reveal>{author.name}</h2>
      <p className="italic-lead" data-reveal>{author.tagline}</p>
      <Rule />
      <p className="small" data-reveal>{author.subtitle}</p>
      <p className="hand" data-reveal>scroll, swipe or use the arrows to turn the page →</p>
    </div>
  )
}

export function Contents({ goToChapter }) {
  return (
    <>
      <header className="chapter-head" data-reveal>
        <p className="eyebrow">Table of</p>
        <h2>Contents</h2>
        <Rule />
      </header>
      <ol className="toc">
        {chapters.slice(1).map((c) => (
          <li key={c.id} data-reveal>
            <button type="button" onClick={() => goToChapter(c.id)}>
              <span className="toc-no">{c.no}</span>
              <span className="toc-title">{c.title}<small>{c.sub}</small></span>
              <span className="toc-dots" />
              <span aria-hidden="true">❧</span>
            </button>
          </li>
        ))}
      </ol>
      <Sprig className="corner-sprig" />
    </>
  )
}

export function AboutPortrait() {
  return (
    <>
      <ChapterHead id="about" />
      <div className="portrait-wrap" data-reveal>
        <PhotoSlot name="profile" caption="Jeevitha, Bengaluru" className="portrait" eager />
        <HoverNote note="a forget-me-not, for the reader" className="portrait-flower">
          <PressedFlower hue="#8d9fb8" size={46} />
        </HoverNote>
      </div>
      <p className="hand center" data-reveal>{about.marginNote}</p>
    </>
  )
}

export function AboutStory() {
  return (
    <div className="page-middle">
      <p className="eyebrow" data-reveal>In which we meet the author</p>
      <Rule />
      {about.opening.map((p, i) => (
        <p key={i} className={i === 0 ? 'prose dropcap' : 'prose'} data-reveal>{p}</p>
      ))}
      <Sprig className="end-sprig" />
    </div>
  )
}

export function Classrooms() {
  return (
    <>
      <header className="sub-head" data-reveal>
        <h3>The classrooms</h3>
        <span className="hand">marks in the margin</span>
      </header>
      <ol className="timeline">
        {about.education.map((e) => (
          <li key={e.what} data-reveal>
            <p className="eyebrow">{e.when}</p>
            <h4>{e.what}</h4>
            <p className="small">{e.where}</p>
            <p className="score">{e.score}</p>
          </li>
        ))}
      </ol>
      <PhotoSlot name="campus" caption="college days" className="wide" tilt={1.5} />
    </>
  )
}

export function Margins() {
  return (
    <>
      <header className="sub-head" data-reveal>
        <h3>Between the lines</h3>
        <span className="hand">a few things worth underlining</span>
      </header>
      <dl className="margins">
        {about.margins.map(([k, v]) => (
          <div key={k} data-reveal>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <PressedFlower className="corner-flower" />
    </>
  )
}
