import { useState } from 'react'

// Best few first. The button only appears once a list outgrows its limit.
export default function List({ items, limit, noun, className, children }) {
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, limit)
  return (
    <>
      <div className={className}>{shown.map(children)}</div>
      {items.length > limit && !all && (
        <button className="btn more" type="button" onClick={() => setAll(true)}>
          See all {items.length} {noun}
        </button>
      )}
    </>
  )
}
