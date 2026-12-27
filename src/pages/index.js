// The running order of the book: two pages per desktop spread.
import { projects } from '../data/content.js'
import { Frontispiece, Contents, AboutPortrait, AboutStory, Classrooms, Margins } from './front.jsx'
import { ProjectIndex, Sketches, projectPage } from './projects.jsx'
import { CurrentAdventure, EarlierAdventures } from '../components/ExperienceSpread.jsx'
import { Victories, Certificates, Cadets, Stage, ToolsOne, ToolsTwo, Aspirations, ToBeContinued } from './chapters.jsx'
import { Invitation, ContactCard } from '../components/ContactPage.jsx'

const make = (chapter, ...components) => components.map((Component) => ({ chapter, Component }))

export const pages = [
  ...make('front', Frontispiece, Contents),
  ...make('about', AboutPortrait, AboutStory, Classrooms, Margins),
  ...make('projects', ProjectIndex, Sketches, ...projects.map(projectPage)),
  ...make('experience', CurrentAdventure, EarlierAdventures),
  ...make('victories', Victories, Certificates),
  ...make('people', Cadets, Stage),
  ...make('tools', ToolsOne, ToolsTwo),
  ...make('next', Aspirations, ToBeContinued),
  ...make('contact', Invitation, ContactCard),
]

export const chapterStart = (id) => pages.findIndex((p) => p.chapter === id)
