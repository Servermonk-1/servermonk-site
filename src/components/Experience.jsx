import { campus, education, work } from '../data/experience.js'

const Job = ({ role, place, dates, text }) => (
  <li>
    <p className="dates">{dates}</p>
    <div>
      <h4>{role}, <span>{place}</span></h4>
      {text && <p>{text}</p>}
    </div>
  </li>
)

export default function Experience() {
  return (
    <div className="experience">
      <h3>Work</h3>
      <ol>{work.map((job) => <Job key={job.place} {...job} />)}</ol>
      <h3>Education</h3>
      <ol><Job role={education.course} place={education.school} dates={education.dates} text={education.result} /></ol>
      <h3>On campus</h3>
      <ol>{campus.map((job) => <Job key={job.role} {...job} />)}</ol>
    </div>
  )
}
