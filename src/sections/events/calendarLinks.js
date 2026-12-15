// "Add to calendar" helpers: a Google Calendar link and a downloadable .ics file. Plain module,
// only importing the shared date helpers. All date maths is UTC arithmetic, so it never depends
// on the machine's time zone.

import { parseEventDate, isPastEvent } from './eventDates.js'

// India Standard Time is a fixed UTC+5:30 (no daylight saving)
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000
const TWO_HOURS_MS = 2 * 60 * 60 * 1000

const pad = (n, width = 2) => String(n).padStart(width, '0')

// Date-time instant (ms) -> YYYYMMDDTHHMMSSZ
function formatUtc(ms) {
  const d = new Date(ms)
  return (
    pad(d.getUTCFullYear(), 4) + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
    'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'
  )
}

// Calendar day (UTC arithmetic on the given parts, so day 32 rolls over) -> YYYYMMDD
function formatDay(year, month, day) {
  const d = new Date(Date.UTC(year, month - 1, day))
  return pad(d.getUTCFullYear(), 4) + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate())
}

// The start and end of an event as calendar fields, or null if it can't be added.
//   { allDay: true,  start: 'YYYYMMDD', end: 'YYYYMMDD' }  (end is exclusive: last day + 1)
//   { allDay: false, start: 'YYYYMMDDTHHMMSSZ', end: 'YYYYMMDDTHHMMSSZ' }
function eventTimes(event) {
  const start = parseEventDate(event?.start)
  if (!start || (start.precision !== 'date' && start.precision !== 'datetime')) return null

  const end = parseEventDate(event.end)
  const endUsable = end && (end.precision === 'date' || end.precision === 'datetime')

  if (start.precision === 'date') {
    // Last day is the end's day (India time for a date-time end), or the start day. An end
    // before the start is ignored.
    let last = { year: start.year, month: start.month, day: start.day }
    if (endUsable && end.from >= start.from) {
      if (end.precision === 'date') {
        last = { year: end.year, month: end.month, day: end.day }
      } else {
        const d = new Date(end.from + IST_OFFSET_MS)
        last = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }
      }
    }
    return {
      allDay: true,
      start: formatDay(start.year, start.month, start.day),
      end: formatDay(last.year, last.month, last.day + 1),
    }
  }

  // Date-time: the end if it is a later date-time, otherwise 2 hours after the start
  const endMs =
    end && end.precision === 'datetime' && end.from > start.from
      ? end.from
      : start.from + TWO_HOURS_MS
  return { allDay: false, start: formatUtc(start.from), end: formatUtc(endMs) }
}

// The description plus, if there is a registerUrl, a blank line and "Register: <url>"
function eventDetails(event) {
  const text = typeof event.description === 'string' ? event.description : ''
  if (!event.registerUrl) return text
  return (text ? text + '\n\n' : '') + 'Register: ' + event.registerUrl
}

// Only upcoming events with a day or exact time can be added (month-only or no start: no)
export function canAddToCalendar(event, now = new Date()) {
  if (isPastEvent(event, now)) return false
  const start = parseEventDate(event.start)
  return !!start && (start.precision === 'date' || start.precision === 'datetime')
}

// Link that opens Google Calendar's "new event" form, filled in
export function googleCalendarUrl(event) {
  const times = eventTimes(event)
  const params = new URLSearchParams()
  params.set('action', 'TEMPLATE')
  params.set('text', event.title ?? '')
  if (times) params.set('dates', times.start + '/' + times.end)
  const details = eventDetails(event)
  if (details) params.set('details', details)
  if (event.venue) params.set('location', event.venue)
  return 'https://calendar.google.com/calendar/render?' + params.toString()
}

// iCalendar TEXT value: escape backslash, semicolon, comma and line breaks
function escapeText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n')
}

// Fold a content line at 75 octets (UTF-8). Continuation lines start with one space, which
// counts toward their 75. Never splits a multibyte character.
const encoder = new TextEncoder()
function foldLine(line) {
  const parts = []
  let current = ''
  let size = 0
  let limit = 75
  for (const ch of line) {
    const bytes = encoder.encode(ch).length
    if (size + bytes > limit) {
      parts.push(current)
      current = ''
      size = 1 // the leading space of the continuation line
      limit = 75
    }
    current += ch
    size += bytes
  }
  parts.push(current)
  return parts.join('\r\n ')
}

// Lowercase, hyphen-separated, ASCII-only slug of a title ('' if nothing is left)
function slugify(title) {
  return String(title ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// A complete .ics file (one VEVENT) for the event
export function buildIcs(event) {
  const times = eventTimes(event)
  const uidStart = String(event.start ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const uid = (slugify(event.title) || 'event') + '-' + uidStart + '@shebuilds'

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SheBuilds Tamil Nadu//Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + uid,
    'DTSTAMP:' + formatUtc(Date.now()),
  ]
  if (times) {
    if (times.allDay) {
      lines.push('DTSTART;VALUE=DATE:' + times.start, 'DTEND;VALUE=DATE:' + times.end)
    } else {
      lines.push('DTSTART:' + times.start, 'DTEND:' + times.end)
    }
  }
  lines.push('SUMMARY:' + escapeText(event.title ?? ''))
  const details = eventDetails(event)
  if (details) lines.push('DESCRIPTION:' + escapeText(details))
  if (event.venue) lines.push('LOCATION:' + escapeText(event.venue))
  lines.push('END:VEVENT', 'END:VCALENDAR')

  return lines.map(foldLine).join('\r\n') + '\r\n'
}

// File name for the download: the slugified title + '.ics'
export function icsFileName(event) {
  return (slugify(event?.title) || 'event') + '.ics'
}
