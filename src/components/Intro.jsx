import portrait from '../assets/portrait.webp'
import portraitSmall from '../assets/portrait-720.webp'
import { profile, facts } from '../data/profile.js'
import { out } from '../lib.js'
import Bubble from './Bubble.jsx'

export default function Intro() {
  const { contact } = profile

  return (
    <header className="intro" id="top">
      <p className="status"><span aria-hidden="true" />{profile.status}</p>

      <div className="portrait">
        <img
          src={portrait}
          srcSet={`${portraitSmall} 720w, ${portrait} 1024w`}
          sizes="(min-width: 700px) 60vw, 122vw"
          width="1024" height="1280"
          alt="Bello Idris Olamide in a navy suit and blue tie, sitting in a wooden armchair"
          fetchPriority="high"
        />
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

      <Bubble place="intro" />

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
