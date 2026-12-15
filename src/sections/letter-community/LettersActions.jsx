
export default function LettersActions({
  phase,
  hasMore,
  onBack,
  onShowOthers,
}) {
  return (
    <div className="letters__actions">
      {phase === 'open' && (
        <button
          type="button"
          onClick={onBack}
          className="letters__pill"
        >
          Back to envelopes
        </button>
      )}

      {phase === 'choose' && hasMore && (
        <button
          type="button"
          onClick={onShowOthers}
          className="letters__pill"
        >
          Show me others
        </button>
      )}
    </div>
  )
}
