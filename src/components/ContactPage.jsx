import { useState } from 'react'
import { contact, author } from '../data/content.js'
import { Mail, Phone, Globe, GraduationCap, Github, Linkedin, Copy, Check } from './Icons.jsx'
import { PressedFlower, Rule, HoverNote } from './Decorations.jsx'
import { Ext, chapter } from '../pages/shared.jsx'

const icons = { mail: Mail, phone: Phone, globe: Globe, school: GraduationCap, github: Github, linkedin: Linkedin }

export function Invitation({ closeBook }) {
  const [copied, setCopied] = useState(false)
  const email = contact.links[0].text
  const copy = () => navigator.clipboard?.writeText(email).then(() => setCopied(true))
  return (
    <div className="page-center">
      <p className="eyebrow" data-reveal>Back cover</p>
      <h2 className="display small-display" data-reveal>{chapter('contact').title}</h2>
      <Rule />
      <p className="hand big" data-reveal>“{contact.invitation}”</p>
      <HoverNote note={`sealed with thanks for reading — ${author.name}`} side="below">
        <img className="back-logo" src="/art/logo.webp" alt="JA monogram" />
      </HoverNote>
      <div className="project-links centered" data-reveal>
        <Ext href={contact.links[0].url} className="btn-ink filled"><Mail size={14} /> Write to me</Ext>
        <button type="button" className="btn-ink" onClick={copy}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy email'}
        </button>
      </div>
      <button type="button" className="ink-link" onClick={closeBook} data-reveal>Close the book</button>
    </div>
  )
}

export function ContactCard() {
  return (
    <div className="page-middle">
      <ul className="contact-list">
        {contact.links.map((l) => {
          const Icon = icons[l.icon]
          return (
            <li key={l.label} data-reveal>
              <Ext href={l.url} className="contact-row">
                <Icon size={18} />
                <span><small>{l.label}</small>{l.text}</span>
              </Ext>
            </li>
          )
        })}
      </ul>
      <p className="hand center" data-reveal>The End — of this volume.</p>
      <PressedFlower className="corner-flower" />
    </div>
  )
}
