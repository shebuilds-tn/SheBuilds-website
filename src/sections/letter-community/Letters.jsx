import { useEffect, useRef, useState } from "react";
import { LETTERS, SUBMIT_LETTER_URL, GUIDE_URL } from "./letters.js";
import { prefersReducedMotion } from "../../siteSections.js";
import LetterEnvelope from "./LetterEnvelope.jsx";
import LetterPaper from "./LetterPaper.jsx";
import LettersEmptyState from "./LettersEmptyState.jsx";
import LettersActions from "./LettersActions.jsx";
import useResponsivePageSize from "./useResponsivePageSize.js";
import "./letters.css";

const OPEN_MS = 900;

export default function Letters() {
  const [order] = useState(() => [...LETTERS].sort(() => Math.random() - 0.5));

  const [start, setStart] = useState(0);
  const [picked, setPicked] = useState(null);
  const [phase, setPhase] = useState("choose");

  const timer = useRef(null);
  const paperRef = useRef(null);

  const { perPage, stageRef } = useResponsivePageSize();

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (phase === "open") {
      paperRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  if (order.length === 0) {
    return <LettersEmptyState />;
  }

  const shown = Array.from(
    { length: Math.min(perPage, order.length) },
    (_, n) => order[(start + n) % order.length],
  );

  const hasMore = order.length > perPage;

  const pick = (letter) => {
    if (phase !== "choose") return;

    clearTimeout(timer.current);
    setPicked(letter);

    if (prefersReducedMotion()) {
      setPhase("open");
      return;
    }

    setPhase("opening");

    timer.current = setTimeout(() => {
      setPhase("open");
    }, OPEN_MS);
  };

  const back = () => {
    clearTimeout(timer.current);
    setPicked(null);
    setPhase("choose");
  };

  const showOthers = () => {
    setStart((current) => (current + perPage) % order.length);
  };

  return (
    <section
      aria-labelledby="letters-heading"
      className="about__intro letters__section letters"
    >
      <h2 id="letters-heading" className="about__heading" data-reveal>
        Letters to Future Builders
      </h2>

      <p className="letters__sub" data-reveal>
        A little advice from someone who once stood where you stand.
      </p>

      <div ref={stageRef} className="letters__stage" data-reveal>
        {phase === "open" ? (
          <LetterPaper key={picked.id} ref={paperRef} letter={picked} />
        ) : (
          <ul className="letters__row">
            {shown.map((letter, index) => (
              <li key={letter.id}>
                <LetterEnvelope
                  letter={letter}
                  index={index}
                  onPick={pick}
                  state={
                    phase === "choose"
                      ? "idle"
                      : letter.id === picked?.id
                        ? "opening"
                        : "leaving"
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {phase === "choose" && (
        <p className="letters__prompt">
          Pick a letter from someone who has been there.
        </p>
      )}

      <LettersActions
        phase={phase}
        hasMore={hasMore}
        onBack={back}
        onShowOthers={showOthers}
      />

      {phase === "open" && (
        <p className="letters__foot">
          Want to write one?{" "}
          <a href={SUBMIT_LETTER_URL} target="_blank" rel="noreferrer">
            Email us
          </a>
          {GUIDE_URL && (
            <>
              {" "}
              or{" "}
              <a href={GUIDE_URL} target="_blank" rel="noreferrer">
                add it with a pull request
              </a>
            </>
          )}
          .
        </p>
      )}
    </section>
  );
}
