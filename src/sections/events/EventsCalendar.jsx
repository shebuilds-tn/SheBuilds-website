import { useMemo, useState } from 'react'
import { eventLink, isPastEvent, matchesEventStatus, parseEventDate } from './eventDates.js'
import './EventsCalendar.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000

const pad = (n) => String(n).padStart(2, '0')
const keyOf = (year, month, day) => `${year}-${pad(month)}-${pad(day)}`

function getIstParts(when) {
  if (when.precision !== 'datetime') {
    return { year: when.year, month: when.month, day: when.day }
  }
  const d = new Date(when.from + IST_OFFSET_MS)
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }
}

// Expand single-day and multi-day events into a Map<'YYYY-MM-DD', Event[]>
function buildDateMap(events) {
  const map = new Map()
  for (const event of events) {
    const start = parseEventDate(event.start)
    if (!start || start.precision === 'month') continue
    const end = parseEventDate(event.end)
    const a = getIstParts(start)
    const b = end && end.precision !== 'month' ? getIstParts(end) : a

    const cursor = new Date(Date.UTC(a.year, a.month - 1, a.day))
    const endUtc = Date.UTC(b.year, b.month - 1, b.day)
    let guard = 0
    while (cursor.getTime() <= endUtc && guard < 60) {
      const k = keyOf(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, cursor.getUTCDate())
      if (!map.has(k)) map.set(k, [])
      map.get(k).push(event)
      cursor.setUTCDate(cursor.getUTCDate() + 1)
      guard += 1
    }
  }
  return map
}

function formatReadableDate(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return `${d} ${MONTH_NAMES[m - 1]} ${y}`
}

export default function EventsCalendar({ events, statusFilter, now }) {
  const [view, setView] = useState(() => ({
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  }))
  const [selectedDate, setSelectedDate] = useState(null)

  const dateMap = useMemo(() => buildDateMap(events), [events])

  // Sync month view when switching filters if the current month has no matching events
  const [prevFilter, setPrevFilter] = useState(statusFilter)
  if (statusFilter !== prevFilter) {
    setPrevFilter(statusFilter)
    const matching = events.filter((e) => matchesEventStatus(e, statusFilter, now))
    const monthPrefix = `${view.year}-${pad(view.month)}-`
    const hasInView = [...dateMap.entries()].some(
      ([k, list]) => k.startsWith(monthPrefix) && list.some((e) => matchesEventStatus(e, statusFilter, now)),
    )
    if (!hasInView && matching.length > 0) {
      const parsed = parseEventDate(matching[0].start)
      if (parsed) {
        const p = getIstParts(parsed)
        setView({ year: p.year, month: p.month })
      }
    }
  }

  const firstWeekday = new Date(Date.UTC(view.year, view.month - 1, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(view.year, view.month, 0)).getUTCDate()

  const cells = []
  for (let i = 0; i < firstWeekday; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d)

  const stepMonth = (delta) => {
    setView(({ year, month }) => {
      const next = new Date(Date.UTC(year, month - 1 + delta, 1))
      return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 }
    })
  }

  const selectedEvents = selectedDate ? (dateMap.get(selectedDate) ?? []) : []

  return (
    <aside className="ecal" aria-label="Events calendar">
      <div className="ecal__card">
        <div className="ecal__header">
          <h3 className="ecal__month">
            {MONTH_NAMES[view.month - 1]} {view.year}
          </h3>
          <div className="ecal__nav">
            <button
              type="button"
              className="ecal__nav-btn"
              aria-label="Previous month"
              onClick={() => stepMonth(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="ecal__nav-btn"
              aria-label="Next month"
              onClick={() => stepMonth(1)}
            >
              ›
            </button>
          </div>
        </div>

        <div className="ecal__weekdays" aria-hidden="true">
          {WEEKDAYS.map((day) => (
            <span key={day} className="ecal__weekday">
              {day}
            </span>
          ))}
        </div>

        <div className="ecal__grid" role="grid" aria-label={`${MONTH_NAMES[view.month - 1]} ${view.year}`}>
          {cells.map((day, idx) => {
            if (!day) {
              return <span key={`empty-${idx}`} className="ecal__cell ecal__cell--empty" aria-hidden="true" />
            }
            const k = keyOf(view.year, view.month, day)
            const dayEvents = dateMap.get(k)
            if (!dayEvents) {
              return (
                <span key={k} className="ecal__cell">
                  {day}
                </span>
              )
            }
            const hasUpcoming = dayEvents.some((e) => !isPastEvent(e, now))
            const isSelected = selectedDate === k
            const toneClass = hasUpcoming ? 'ecal__cell--upcoming' : 'ecal__cell--completed'

            return (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedDate((cur) => (cur === k ? null : k))}
                aria-pressed={isSelected}
                aria-label={`${formatReadableDate(k)}: ${dayEvents.map((e) => e.title).join(', ')}. Click to view description`}
                className={`ecal__cell ecal__cell--event ${toneClass}${isSelected ? ' ecal__cell--selected' : ''}`}
              >
                {day}
                <span className="ecal__dot" aria-hidden="true" />
              </button>
            )
          })}
        </div>

        <div className="ecal__legend">
          <span className="ecal__legend-item">
            <span className="ecal__swatch ecal__swatch--completed" aria-hidden="true" />
            Completed
          </span>
          <span className="ecal__legend-item">
            <span className="ecal__swatch ecal__swatch--upcoming" aria-hidden="true" />
            Upcoming
          </span>
        </div>
      </div>

      {selectedDate && selectedEvents.length > 0 ? (
        <div className="ecal__detail" role="region" aria-live="polite" aria-label="Selected date event details">
          <div className="ecal__detail-head">
            <span className="ecal__detail-date">{formatReadableDate(selectedDate)}</span>
            <button
              type="button"
              className="ecal__detail-close"
              aria-label="Clear selected date"
              onClick={() => setSelectedDate(null)}
            >
              ×
            </button>
          </div>

          <ul className="ecal__detail-list">
            {selectedEvents.map((event) => {
              const link = eventLink(event, now)
              return (
                <li key={event.id} className="ecal__detail-item">
                  <h4 className="ecal__detail-title">{event.title}</h4>
                  {event.venue && <p className="ecal__detail-venue">{event.venue}</p>}
                  <p className="ecal__detail-desc">{event.description}</p>
                  {link && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ecal__detail-link"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <div className="ecal__detail ecal__detail--empty">
          Click any marked date on the calendar to view the event description.
        </div>
      )}
    </aside>
  )
}
