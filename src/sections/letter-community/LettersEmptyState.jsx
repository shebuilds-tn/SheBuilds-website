
import { SUBMIT_LETTER_URL } from './letters.js'

export default function LettersEmptyState() {
  return (
    <section
      aria-labelledby="letters-heading"
      className="about__intro letters__section"
    >
      <h2
        id="letters-heading"
        className="about__heading"
        data-reveal
      >
        Letters to Future Builders
      </h2>

      <p className="letters__sub" data-reveal>
        Letters will be added soon.
      </p>

      <a
        href={SUBMIT_LETTER_URL}
        target="_blank"
        rel="noreferrer"
        className="letters__pill"
        data-reveal
      >
        Write the first letter
      </a>
    </section>
  )
}
