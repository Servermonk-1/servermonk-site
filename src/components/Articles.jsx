import { articles } from '../data/articles.js'
import { formatDate, out } from '../lib.js'
import List from './List.jsx'
import Picture from './Picture.jsx'

export default function Articles() {
  return (
    <List items={articles} limit={7} noun="articles" className="articles">
      {(article) => (
        <article className="article" key={article.title}>
          <Picture url={article.url} name={article.image} alt="" />
          <h3>{article.url ? <a href={article.url} {...out}>{article.title}</a> : article.title}</h3>
          {article.text && <p>{article.text}</p>}
          <p className="meta">{article.project}, {formatDate(article.date)}</p>
        </article>
      )}
    </List>
  )
}
