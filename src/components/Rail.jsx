import { useEffect, useRef, useState } from 'react'
import avatar from '../assets/avatar.webp'
import { profile } from '../data/profile.js'
import { out } from '../lib.js'
import ThemeButton from './ThemeButton.jsx'

export default function Rail({ sections }) {
  const [active, setActive] = useState(null)
  const nav = useRef(null)

  // On phones the menu scrolls sideways, so keep the current section in view.
  useEffect(() => {
    const link = nav.current?.querySelector('[aria-current]')
    if (link) nav.current.scrollTo({ left: link.offsetLeft - nav.current.offsetLeft - 24 })
  }, [active])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-30% 0px -65%' },
    )
    sections.forEach(({ id }) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <aside className="rail">
      <a className="rail-me" href="#top">
        <img src={avatar} alt="" width="56" height="56" />
        <span><b>{profile.handle}</b><small>{profile.name}</small></span>
      </a>
      <nav aria-label="Sections" ref={nav}>
        {sections.map(({ id, name }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{name}</a>
        ))}
      </nav>
      <ThemeButton />
      <div className="rail-actions">
        <a className="btn btn-main" href={profile.contact.x} {...out}>DM me</a>
        <a className="btn" href={profile.resume} download>Resume</a>
      </div>
    </aside>
  )
}
