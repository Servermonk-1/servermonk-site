import { articles } from '../data/articles.js'
import { formatDate, out } from '../lib.js'
import List from './List.jsx'
import Picture from './Picture.jsx'

export default function Articles() {
  return (
    <List items={articles} limit={7} noun="articles" className="articles">
      {(article) => (
        <article className="article" key={article.url}>
          <Picture url={article.url} alt="" />
          {article.win && <p className="win-tag">{article.win}</p>}
          <h3><a href={article.url} {...out}>{article.title}</a></h3>
          {article.text && <p>{article.text}</p>}
          <p className="meta">{article.project}, {formatDate(article.date)}</p>
        </article>
      )}
    </List>
  )
}
