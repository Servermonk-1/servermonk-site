import Intro from './components/Intro.jsx'
import Rail from './components/Rail.jsx'
import Bubble from './components/Bubble.jsx'
import Projects from './components/Projects.jsx'
import Articles from './components/Articles.jsx'
import Posts from './components/Posts.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Trades from './components/Trades.jsx'
import Contact from './components/Contact.jsx'
import { trades } from './data/trades.js'

const sections = [
  { id: 'build', name: 'Build', title: 'Things I built', Body: Projects },
  { id: 'write', name: 'Write', title: 'Articles I wrote', Body: Articles, bubble: 'articles' },
  { id: 'signal', name: 'Signal', title: 'Posts from my X', Body: Posts },
  trades.length > 0 && { id: 'trade', name: 'Trade', title: 'Trades I took', Body: Trades },
  { id: 'experience', name: 'Experience', title: 'Experience and education', Body: Experience, bubble: 'experience' },
  { id: 'skills', name: 'Skills', title: 'Skills', Body: Skills },
  { id: 'contact', name: 'Contact', title: "Let's work", Body: Contact },
].filter(Boolean)

export default function App() {
  return (
    <>
      <a className="skip" href="#build">Skip to my work</a>
      <Intro />
      <div className="page">
        <Rail sections={sections} />
        <main>
          {sections.map(({ id, title, Body, bubble }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{title}</h2>
              <Body />
              {bubble && <Bubble place={bubble} />}
            </section>
          ))}
        </main>
      </div>
    </>
  )
}
