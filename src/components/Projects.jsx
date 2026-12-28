import { projects } from '../data/projects.js'
import { out, projectImage } from '../lib.js'
import { Tools } from './Icon.jsx'
import List from './List.jsx'

export default function Projects() {
  return (
    <List items={projects} limit={6} noun="projects" className="projects">
      {(project) => (
        <article className="project" key={project.name}>
          <a className="shot" href={project.live} {...out} tabIndex={-1} aria-hidden="true">
            <img src={projectImage(project.image)} alt="" width={project.size[0]} height={project.size[1]} loading="lazy" />
          </a>
          <div>
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            {project.points.length > 0 && <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            <p className="proof">{project.proof}</p>
            <Tools items={project.tools} />
            <p className="go">
              <a href={project.live} {...out}>Open {project.name}</a>
              <a href={project.code} {...out}>See the code</a>
            </p>
          </div>
        </article>
      )}
    </List>
  )
}
