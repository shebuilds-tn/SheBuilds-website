import { forwardRef } from 'react'

const LetterPaper = forwardRef(function LetterPaper({ letter }, ref) {
  return (
    <article ref={ref} tabIndex={-1} aria-label={`Letter from ${letter.name}`} className="letters__paper">
      <p className="letters__greeting">Dear future builder,</p>
      {letter.paragraphs.map((p, n) => (
        <p key={n} className="letters__text">{p}</p>
      ))}
      <p className="letters__closing">With love,</p>
      <p className="letters__name">{letter.name}</p>
      <p className="letters__role">{letter.org ? `${letter.role}, ${letter.org}` : letter.role}</p>
      {letter.placeholder && <p className="letters__sample">Sample letter</p>}
    </article>
  )
})

export default LetterPaper