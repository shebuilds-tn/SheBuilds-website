// One milestone: clickable card + dashed connector + diamond on the axis + year label.
// `position` ("up" | "down") picks the side of the axis the card sits on (desktop).
export default function TimelineItem({ data, isRevealed, position, onSelect }) {
  const { year, title, description, color } = data

  return (
    <li
      className={`journey__item journey__item--${position}${isRevealed ? ' is-revealed' : ''}`}
      style={{ '--card-color': color }}
    >
      <button
        type="button"
        className="journey__card"
        onClick={(e) => onSelect(e.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`${year} — ${title}. Click to view milestone popup`}
      >
        <span className="journey__card-year">
          {year}
          <span className="journey__card-dash"> —</span>
        </span>
        <span className="journey__card-title">{title}</span>
        <span className="journey__card-text">{description}</span>
      </button>

      <span className="journey__node" aria-hidden="true">
        <span className="journey__stem" />
        <span className="journey__diamond" />
      </span>

      <span className="journey__year">{year}</span>

      {/* Axis segment reaching the next diamond. Hidden on the last item. */}
      <span className="journey__rail" aria-hidden="true" />
    </li>
  )
}
