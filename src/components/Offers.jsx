import { offers, singles, steps } from '../data/offers.js'
import { profile } from '../data/profile.js'
import { out } from '../lib.js'
import Icon from './Icon.jsx'

export default function Offers() {
  return (
    <div className="offers">
      <p className="lead">Pick what fits, then DM me on X. We agree the price around your project and budget.</p>
      <div className="offer-list">
        {offers.map(({ name, text, items }) => (
          <article className="offer" key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="btn" href={profile.contact.x} {...out}><Icon name="X" />DM me for {name}</a>
          </article>
        ))}
      </div>
      <h3>How it works</h3>
      <ol className="steps">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <h3>Just need one thing?</h3>
      <ul className="singles">
        {singles.map((item) => <li key={item}><a className="btn" href={profile.contact.x} {...out}>{item}</a></li>)}
      </ul>
    </div>
  )
}
