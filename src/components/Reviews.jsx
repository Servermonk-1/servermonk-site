import { reviews } from '../data/reviews.js'

export default function Reviews() {
  return (
    <div className="reviews">
      {reviews.map(({ from, about, text }) => (
        <figure className="review" key={text}>
          <blockquote>{text}</blockquote>
          <figcaption><b>{from}</b>, {about}</figcaption>
        </figure>
      ))}
    </div>
  )
}
