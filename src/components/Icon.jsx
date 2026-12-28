import {
  siBootstrap, siCss, siExpress, siGithub, siGmail, siHtml5, siJavascript, siLeaflet, siMongodb,
  siNodedotjs, siPython, siReact, siSocketdotio, siTailwindcss, siTelegram, siWhatsapp, siX,
} from 'simple-icons'

// Real logos in their real colours. Black logos follow the text colour, so they show on both backgrounds.
const icons = {
  X: siX, WhatsApp: siWhatsapp, Telegram: siTelegram, Email: siGmail, GitHub: siGithub,
  JavaScript: siJavascript, React: siReact, 'React 19': siReact, Python: siPython, 'Node.js': siNodedotjs,
  Express: siExpress, 'Express 5': siExpress, MongoDB: siMongodb, 'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap, HTML: siHtml5, CSS: siCss, 'Socket.IO': siSocketdotio, Leaflet: siLeaflet,
}
const shades = { X: 'currentColor', GitHub: 'currentColor', Express: 'currentColor', 'Express 5': 'currentColor', 'Socket.IO': 'currentColor', CSS: '#9b72cf' }

export default function Icon({ name }) {
  const icon = icons[name]
  if (!icon) return null
  return (
    <svg className={shades[name] === 'currentColor' ? 'icon mono' : 'icon'} viewBox="0 0 24 24" width="18" height="18" fill={shades[name] ?? `#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

export const Tools = ({ items }) => (
  <ul className="tools">{items.map((item) => <li key={item}><Icon name={item} />{item}</li>)}</ul>
)
