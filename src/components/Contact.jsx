import { profile } from '../data/profile.js'
import { out } from '../lib.js'
import Icon from './Icon.jsx'

export default function Contact() {
  const { contact, email, phone } = profile
  return (
    <div className="contact">
      <p>My X DMs are open to everyone. Tell me what you're working on and what you need made.</p>
      <div className="actions">
        <a className="btn btn-main" href={contact.x} {...out}><Icon name="X" />DM me on X</a>
        <a className="btn" href={profile.resume} download>Download resume</a>
      </div>
      <dl>
        <div><dt><Icon name="Email" />Email</dt><dd><a href={contact.email}>{email}</a></dd></div>
        <div><dt><Icon name="WhatsApp" />WhatsApp</dt><dd><a href={contact.whatsapp} {...out}>{phone}</a></dd></div>
        <div><dt><Icon name="Telegram" />Telegram</dt><dd><a href={contact.telegram} {...out}>@servermonk</a></dd></div>
        <div><dt><Icon name="GitHub" />GitHub</dt><dd><a href={contact.github} {...out}>Servermonk-1</a></dd></div>
      </dl>
    </div>
  )
}
