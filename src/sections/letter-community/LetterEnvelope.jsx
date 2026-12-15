// One small sealed envelope; the sender's name and role are printed underneath
export default function LetterEnvelope({ letter, index, state, onPick }) {
  const sender = letter.org ? `${letter.role}, ${letter.org}` : letter.role

  return (
    <button
      type="button"
      onClick={() => onPick(letter)}
      style={{ '--i': index }}
      aria-label={`Open the letter from ${letter.name}, ${sender}`}
      className={`letters__envelope${state === 'opening' ? ' is-opening' : ''}${state === 'leaving' ? ' is-leaving' : ''}`}
    >
      <span className="letters__env">
        <svg viewBox="0 0 300 200" className="letters__env-body" aria-hidden="true">
          <rect x="2" y="2" width="296" height="196" rx="12" className="letters__env-fill" />
          <path d="M2 198 L150 100 L298 198 Z" className="letters__env-pocket" />
          <path d="M2 2 L150 100 M298 2 L150 100" className="letters__env-line" />
        </svg>
        <svg viewBox="0 0 300 120" className="letters__flap" aria-hidden="true">
          <path d="M2 2 L150 116 L298 2 Z" className="letters__env-flap" />
        </svg>
        <span className="letters__seal" aria-hidden="true">SB</span>
      </span>

      <span className="letters__from">
        <span className="letters__from-name">
          <span className="letters__from-tag">From</span> {letter.name}
        </span>
        <span className="letters__from-role">{sender}</span>
      </span>
    </button>
  )
}