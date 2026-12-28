import { messages } from '../data/messages.js'

export default function Bubble({ place }) {
  const message = messages.find((item) => item.place === place)
  if (!message) return null
  return (
    <figure className={`bubble bubble-${place}`}>
      <blockquote>{message.text}</blockquote>
      <figcaption><b>{message.from}</b> {message.about}</figcaption>
    </figure>
  )
}
