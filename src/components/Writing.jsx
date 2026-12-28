import { documents } from '../data/documents.js'
import { out } from '../lib.js'
import Articles from './Articles.jsx'

export default function Writing() {
  return (
    <>
      <h3 className="group">Technical document</h3>
      {documents.map(({ title, file, cover, text, points, meta }) => (
        <article className="project document" key={file}>
          <a className="shot" href={file} {...out} tabIndex={-1} aria-hidden="true"><img src={cover} alt="" width="1000" height="760" loading="lazy" /></a>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            <p className="meta">{meta}</p>
            <p className="go"><a href={file} {...out}>Read the document</a></p>
          </div>
        </article>
      ))}
      <h3 className="group">Articles</h3>
      <Articles />
    </>
  )
}
