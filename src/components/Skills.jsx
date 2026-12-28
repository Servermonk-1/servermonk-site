import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <dl className="skills">
      {skills.map(({ name, items }) => (
        <div key={name}><dt>{name}</dt><dd>{items.join(', ')}</dd></div>
      ))}
    </dl>
  )
}
