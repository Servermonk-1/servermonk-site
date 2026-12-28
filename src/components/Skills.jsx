import { skills } from '../data/skills.js'
import { Tools } from './Icon.jsx'

export default function Skills() {
  return (
    <dl className="skills">
      {skills.map(({ name, items }) => (
        <div key={name}><dt>{name}</dt><dd>{name === 'Code' ? <Tools items={items} /> : items.join(', ')}</dd></div>
      ))}
    </dl>
  )
}
