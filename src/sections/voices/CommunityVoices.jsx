import { useRef } from 'react'
import { COMMUNITY_VOICES } from '../../data/communityVoices.js'
import { useReveal } from '../../hooks/useReveal.js'

const CARD_TONES = ['bg-sky', 'bg-accent-alt', 'bg-accent']

/** LinkedIn icon matching the site's stroke icon style. */
function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
      <path d="M10 21v-7a6 6 0 0 1 12 0v7h-4v-7a2 2 0 0 0-4 0v7Z" />
    </svg>
  )
}

/**
 * Clickable LinkedIn testimonial cards highlighting community attendee experiences.
 */
export default function CommunityVoices() {
  const sectionRef = useRef(null)
  useReveal(sectionRef, 'scroll')

  return (
    <section
      id="community-voices"
      ref={sectionRef}
      aria-labelledby="community-voices-heading"
      className="site-container py-14 md:py-16 max-sm:py-12"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 font-body text-xs font-bold tracking-widest text-primary uppercase">
            LinkedIn Reflections
          </p>
          <h2 id="community-voices-heading" className="about__heading mb-0">
            Community Voices
          </h2>
        </div>

        <p className="w-fit max-w-md rounded-2xl border-2 border-ink bg-brown px-4 py-2.5 font-display text-sm font-extrabold leading-snug tracking-tight text-ink shadow-brutal-sm sm:px-5 sm:text-base">
          Stories and highlights shared by event attendees on LinkedIn. Click any card to view the
          original post.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_VOICES.map((voice, index) => {
          const toneClass = CARD_TONES[index % CARD_TONES.length]
          return (
            <li key={voice.id} data-reveal style={{ '--reveal-i': index % 6 }} className="flex">
              <a
                href={voice.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read ${voice.name}'s post on LinkedIn (opens in a new tab)`}
                className={`group flex w-full flex-col justify-between gap-5 rounded-2xl border-2 border-ink ${toneClass} p-6 text-ink shadow-brutal transition-all duration-200 ease-out motion-reduce:transition-none hover:-translate-x-0.5 hover:-translate-y-1 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`}
              >
                <blockquote className="m-0">
                  <p className="font-body text-base font-semibold leading-snug text-ink">
                    &ldquo;{voice.highlight}&rdquo;
                  </p>
                </blockquote>

                <div className="flex items-center justify-between gap-3 border-t-2 border-ink/20 pt-4">
                  <span className="truncate font-display text-base font-bold text-ink">
                    {voice.name}
                  </span>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-background text-primary shadow-brutal-sm transition-colors duration-200 group-hover:bg-primary group-hover:text-background motion-reduce:transition-none">
                    <LinkedInIcon />
                  </span>
                </div>
              </a>
            </li>
          )
        })}
      </ul>

      <div
        data-reveal
        className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-surface px-6 py-5 shadow-brutal"
      >
        <div>
          <h3 className="font-display text-lg font-bold text-ink">
            Share your experience with us
          </h3>
          <p className="mt-1 font-body text-sm font-medium text-muted">
            Attended a SheBuilds Tamil Nadu meetup? Share your story on LinkedIn or send it our way to be featured.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://www.linkedin.com/company/shebuildsecosystem/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-primary px-5 py-2.5 font-body text-sm font-semibold text-background shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <LinkedInIcon />
            Share on LinkedIn <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=team@shebuildschennai.in&su=My%20SheBuilds%20Experience%20-%20Community%20Voices&body=Hello%20SheBuilds%20Team,%0A%0AI%20would%20love%20to%20share%20my%20LinkedIn%20post%20from%20a%20SheBuilds%20Tamil%20Nadu%20event!%0A%0AName:%20%0ALinkedIn%20Post%20URL:%20%0AHighlight:%20%0A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-background px-5 py-2.5 font-body text-sm font-semibold text-ink shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Send us your post <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
