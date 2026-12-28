import face from '../assets/avatar.webp'
import { profile, facts } from '../data/profile.js'
import { out } from '../lib.js'
import DotAvatar from './DotAvatar.jsx'

export default function Intro() {
  const { contact } = profile
  return (
    <header className="intro" id="top">
      <div className="me">
        <img src={face} alt="" width="44" height="44" />
        <p className="status"><span aria-hidden="true" />{profile.status}</p>
      </div>

      <div className="identity">
        <h1>{profile.handle}</h1>
        <p className="name">{profile.name}</p>
        <p className="role">{profile.role}</p>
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

      <DotAvatar />

      <ul className="facts">
        {facts.map((fact) => (
          <li key={fact.label}><strong>{fact.value}</strong> <span>{fact.label}</span></li>
        ))}
      </ul>
    </header>
  )
}
