import face from '../assets/avatar.webp'
import { profile, facts } from '../data/profile.js'
import { articles } from '../data/articles.js'
import { posts } from '../data/posts.js'
import { out, postImage } from '../lib.js'
import Bubble from './Bubble.jsx'

export default function Intro() {
  const { contact } = profile
  const winner = articles.find((article) => article.win)
  const graphic = posts.find((post) => post.showInIntro)

  return (
    <header className="intro" id="top">
      <div className="me">
        <img src={face} alt="Bello Idris Olamide" width="60" height="60" />
        <p className="status"><span aria-hidden="true" />{profile.status}</p>
      </div>

      <div className="identity">
        <h1>
          {profile.name.map((part) => <span key={part}>{part} </span>)}
        </h1>
        <p className="role">
          <a href={contact.x} {...out}>{profile.handle}</a> {profile.role}
        </p>
        <p className="line">{profile.line}</p>

        <div className="actions">
          <a className="btn btn-main" href={contact.x} {...out}>DM me on X</a>
          <a className="btn" href={profile.resume} download>Download resume</a>
        </div>
        <nav className="links" aria-label="Contact">
          <a href={contact.whatsapp} {...out}>WhatsApp</a>
          <a href={contact.telegram} {...out}>Telegram</a>
          <a href={contact.email}>Email</a>
          <a href={contact.github} {...out}>GitHub</a>
        </nav>
      </div>

      <div className="work">
        <a className="work-graphic" href={graphic.url} {...out}>
          <img src={postImage(graphic.url)} alt={graphic.alt} width="680" height="680" />
        </a>
        <a className="work-winner" href={winner.url} {...out}>
          <img src={postImage(winner.url)} alt={winner.title} width="1200" height="480" fetchPriority="high" />
          <span>{winner.win}</span>
        </a>
        <Bubble place="intro" />
      </div>

      <ul className="facts">
        {facts.map((fact) => {
          const body = <><strong>{fact.value}</strong> <span>{fact.label}</span></>
          return (
            <li key={fact.label} className={fact.win ? 'win' : undefined}>
              {fact.href ? <a href={fact.href} {...out}>{body}</a> : body}
            </li>
          )
        })}
      </ul>
    </header>
  )
}
