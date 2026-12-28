import avatar from '../assets/avatar-x.webp'
import { posts } from '../data/posts.js'
import { formatDate, out } from '../lib.js'
import List from './List.jsx'
import Picture from './Picture.jsx'

const COUNTS = ['views', 'likes', 'reposts', 'replies']

// Mentions are blue, the way X shows them
const withMentions = (text) =>
  text.split(/(@\w+)/).map((part, i) => (i % 2 ? <span className="mention" key={i}>{part}</span> : part))

export default function Posts() {
  return (
    <List items={posts.filter((post) => !post.hidden)} limit={8} noun="posts" className="posts">
      {(post) => (
        <article className="post" key={post.url}>
          <header>
            <img src={avatar} alt="" width="44" height="44" loading="lazy" />
            <p><b>bio_the_great</b><span>@servermonk15, {formatDate(post.date)}</span></p>
          </header>
          <p className={post.text ? 'post-text' : 'post-about'}>{withMentions(post.text ?? post.about)}</p>
          {post.picture !== false && <Picture url={post.url} alt={post.alt ?? ''} video={post.video} size={post.size} />}
          <footer>
            {COUNTS.filter((key) => post.counts?.[key]).map((key) => (
              <span key={key}><b>{post.counts[key]}</b> {key}</span>
            ))}
            <a href={post.url} {...out}>{post.video ? 'Watch on X' : 'Read on X'}</a>
          </footer>
        </article>
      )}
    </List>
  )
}
