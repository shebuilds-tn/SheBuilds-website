import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import EventCarousel from './EventCarousel.jsx'
import EventsCalendar from './EventsCalendar.jsx'
import { pillClass } from '../../components/filterStyles.js'
import { matchesEventStatus } from './eventDates.js'
import { getEvents } from './loadEvents.js'
import { resultsAnnouncement } from './eventTimeline.js'

const STATUS_FILTERS = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
  { id: 'collaborated', label: 'Collaborated' },
]

export default function Events() {
  const [now] = useState(() => new Date())
  const events = useMemo(() => getEvents(now), [now])
  const [statusFilter, setStatusFilter] = useState('upcoming')

  const filtered = useMemo(
    () => events.filter((event) => matchesEventStatus(event, statusFilter, now)),
    [events, statusFilter, now],
  )

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="site-container min-h-screen scroll-mt-24 py-16 md:py-20 max-sm:py-10"
    >
      <h2 id="events-heading" className="about__heading">
        Events
      </h2>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter events">
          {STATUS_FILTERS.map(({ id, label }) => {
            const active = statusFilter === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(id)}
                className={pillClass(active)}
              >
                {label}
              </button>
            )
          })}
        </div>

        <Link
          aria-label="View all events"
          to="/events"
          className={`${pillClass(false)} shrink-0 whitespace-nowrap`}
        >
          View all<span className="max-sm:hidden"> events</span> <span aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Screen readers only: announced when the filter changes */}
      <p aria-live="polite" className="sr-only">
        {resultsAnnouncement(filtered.length)}
      </p>

      <div className="events-layout">
        <div className="min-w-0">
          {filtered.length > 0 ? (
            <EventCarousel key={statusFilter} events={filtered} compact />
          ) : (
            <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 rounded-2xl border-2 border-ink bg-surface p-8 text-center shadow-brutal">
              <p className="font-display text-xl font-bold text-ink">
                No {statusFilter} events
              </p>
              <p className="font-body text-sm text-muted">
                Switch filters or explore the calendar to view our other events.
              </p>
            </div>
          )}
        </div>

        <EventsCalendar events={events} statusFilter={statusFilter} now={now} />
      </div>
    </section>
  )
}
