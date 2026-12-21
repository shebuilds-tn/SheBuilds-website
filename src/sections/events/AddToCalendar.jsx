import { buildIcs, canAddToCalendar, googleCalendarUrl, icsFileName } from './calendarLinks.js'

// Two small outline pills under an upcoming event's Register button: open it in Google Calendar,
// or download a .ics file (Apple Calendar, Outlook and others). Renders nothing when the event
// can't be put on a calendar (past, month-only or no date), so there is never a dead button.
const PILL_CLASS =
  'inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-surface px-3 py-1.5 font-body text-sm font-bold text-ink shadow-brutal-sm transition motion-reduce:transition-none hover:bg-background active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-sm:px-2 max-sm:py-1 max-sm:text-xs'

const iconProps = {
  'aria-hidden': true,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-4 w-4 shrink-0 max-sm:size-3.5',
}

function downloadIcs(event) {
  const blob = new Blob([buildIcs(event)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = icsFileName(event)
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function AddToCalendar({ event, now }) {
  if (!canAddToCalendar(event, now)) return null

  return (
    <div role="group" aria-label={`Add ${event.title} to your calendar`} className="flex flex-wrap gap-2">
      <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={PILL_CLASS}>
        <svg {...iconProps}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18M12 13v5M9.5 15.5h5" />
        </svg>
        Google
        <span className="sr-only">Calendar for {event.title} (opens in a new tab)</span>
      </a>
      <button type="button" onClick={() => downloadIcs(event)} className={PILL_CLASS}>
        <svg {...iconProps}>
          <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14" />
        </svg>
        .ics file
        <span className="sr-only"> for {event.title}</span>
      </button>
    </div>
  )
}
