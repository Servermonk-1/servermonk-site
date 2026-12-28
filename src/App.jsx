import Intro from './components/Intro.jsx'
import Rail from './components/Rail.jsx'
import Videos from './components/Videos.jsx'
import Projects from './components/Projects.jsx'
import Writing from './components/Writing.jsx'
import Posts from './components/Posts.jsx'
import Offers from './components/Offers.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Trades from './components/Trades.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import { trades } from './data/trades.js'

const sections = [
  { id: 'watch', name: 'Watch', title: 'Videos I made', Body: Videos },
  { id: 'build', name: 'Build', title: 'Things I built', Body: Projects },
  { id: 'write', name: 'Write', title: 'What I write', Body: Writing },
  { id: 'posts', name: 'Posts', title: 'Posts from my X', Body: Posts },
  { id: 'offers', name: 'Offers', title: 'Work with me', Body: Offers },
  trades.length > 0 && { id: 'trade', name: 'Trade', title: 'Trades I took', Body: Trades },
  { id: 'experience', name: 'Experience', title: 'Experience and education', Body: Experience },
  { id: 'skills', name: 'Skills', title: 'Skills', Body: Skills },
  { id: 'reviews', name: 'Reviews', title: 'What clients say', Body: Reviews },
  { id: 'contact', name: 'Contact', title: "Contact", Body: Contact },
].filter(Boolean)

export default function App() {
  return (
    <>
      <a className="skip" href="#watch">Skip to my work</a>
      <Intro />
      <div className="page">
        <Rail sections={sections} />
        <main>
          {sections.map(({ id, title, Body }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{title}</h2>
              <Body />
            </section>
          ))}
          <footer className="end">
            <p>servermonk, Ibadan, Nigeria</p>
            <a href="#top">Back to top</a>
          </footer>
        </main>
      </div>
    </>
  )
}
