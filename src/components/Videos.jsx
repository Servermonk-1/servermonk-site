import { useEffect, useRef, useState } from 'react'
import { videos } from '../data/videos.js'
import { out } from '../lib.js'
import List from './List.jsx'

// Plays silently while on screen, and stops when scrolled away.
function Clip({ file, title, text, url }) {
  const ref = useRef(null)
  const [sound, setSound] = useState(false)

  // Phones get the lighter copy
  const load = () => {
    const small = matchMedia('(max-width: 699px)').matches ? '-small' : ''
    if (!ref.current.src) ref.current.src = `/videos/${file}${small}.mp4`
  }

  useEffect(() => {
    const video = ref.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData
    let wait
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.15) {
        clearTimeout(wait)
        if (!video.src) return
        // Letting go of the file stops the download, so it never slows the rest of the page
        video.pause()
        video.muted = true
        video.removeAttribute('src')
        video.load()
      } else if (entry.intersectionRatio >= 0.5) {
        clearTimeout(wait)
        // A short wait, so scrolling straight past downloads nothing
        wait = setTimeout(() => {
          load()
          if (!calm) video.play().catch(() => {})
        }, 300)
      }
    }, { threshold: [0, 0.15, 0.5] })
    watcher.observe(video)
    return () => {
      clearTimeout(wait)
      watcher.disconnect()
    }
  }, [])

  const playWithSound = () => {
    const video = ref.current
    load()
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
        <video ref={ref} poster={`/videos/${file}.webp`} width="1280" height="720"
          muted loop playsInline controls preload="none" aria-label={title} onVolumeChange={onVolumeChange} />
        {!sound && <button type="button" onClick={playWithSound} aria-label={`Play ${title} with sound`}>Sound on</button>}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {url && <p className="go"><a href={url} {...out}>See it on X</a></p>}
    </article>
  )
}

export default function Videos() {
  return <List items={videos} limit={6} noun="videos" className="clips">{(video) => <Clip key={video.file} {...video} />}</List>
}
