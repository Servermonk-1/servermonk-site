import { useEffect, useRef, useState } from 'react'
import { videos } from '../data/videos.js'
import { out } from '../lib.js'
import List from './List.jsx'

// Plays silently while on screen, and stops when scrolled away.
function Clip({ file, title, text, url }) {
  const ref = useRef(null)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const video = ref.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.15) {
        video.pause()
        video.muted = true
      } else if (entry.intersectionRatio >= 0.5 && !calm) video.play().catch(() => {})
    }, { threshold: [0, 0.15, 0.5] })
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [])

  const playWithSound = () => {
    const video = ref.current
    video.currentTime = 0
    video.muted = false
    video.play().catch(() => {})
  }
  // Only one video is ever heard at a time
  const onVolumeChange = () => {
    const video = ref.current
    const heard = !video.muted && video.volume > 0
    setSound(heard)
    if (heard) document.querySelectorAll('.clip video').forEach((other) => { if (other !== video) other.muted = true })
  }

  return (
    <article className="clip">
      <div className="screen">
        <video ref={ref} src={`/videos/${file}.mp4`} poster={`/videos/${file}.webp`} width="1280" height="720"
          muted loop playsInline controls preload="none" aria-label={title} onVolumeChange={onVolumeChange} />
        {!sound && <button type="button" onClick={playWithSound} aria-label={`Play ${title} with sound`}>Sound on</button>}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <p className="go"><a href={url} {...out}>See it on X</a></p>
    </article>
  )
}

export default function Videos() {
  return <List items={videos} limit={6} noun="videos" className="clips">{(video) => <Clip key={video.file} {...video} />}</List>
}
