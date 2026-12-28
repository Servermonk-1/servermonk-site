import { offers, singles } from '../data/offers.js'
import { profile } from '../data/profile.js'
import { out } from '../lib.js'
import Icon from './Icon.jsx'

const ask = (what) =>
  `${profile.contact.whatsapp}?text=${encodeURIComponent(`Hi servermonk, I saw your site. I want to talk about: ${what}. My project is `)}`

export default function Offers() {
  return (
    <div className="offers">
      <p className="lead">Pick what fits, then message me. We agree the price around your project and budget.</p>
      <div className="offer-list">
        {offers.map(({ name, text, items }) => (
          <article className="offer" key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="btn" href={ask(name)} {...out}><Icon name="WhatsApp" />Talk price for {name}</a>
          </article>
        ))}
      </div>
      <h3>Just need one thing?</h3>
      <ul className="singles">
        {singles.map((item) => <li key={item}><a className="btn" href={ask(item)} {...out}>{item}</a></li>)}
      </ul>
      <p className="lead">Prefer X? <a href={profile.contact.x} {...out}>Send me a DM</a>, they are open.</p>
    </div>
  )
}
