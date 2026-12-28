import { postId, postImage } from '../lib.js'

// Shows the real picture once it is in src/assets/posts. Until then the empty
// slot is only visible while developing, never on the published site.
export default function Picture({ url, alt, video }) {
  const src = postImage(url)
  if (src && video) {
    return (
      <a className="video" href={url} target="_blank" rel="noreferrer" aria-label="Watch the video on X">
        <img className="picture" src={src} alt="" loading="lazy" />
        <span aria-hidden="true">▶ {video}</span>
      </a>
    )
  }
  if (src) return <img className="picture" src={src} alt={alt} loading="lazy" />
  if (!import.meta.env.DEV) return null
  return (
    <div className="slot">
      <b>{video ? 'Video cover goes here' : 'Picture goes here'}</b>
      <span>src/assets/posts/{postId(url)}.jpg</span>
    </div>
  )
}
