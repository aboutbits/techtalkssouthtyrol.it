import type { Event } from './types'

const timeZone = 'Europe/Rome'

function toDate(date: string) {
  // Noon UTC is the same calendar day in Europe/Rome
  return new Date(`${date}T12:00:00Z`)
}

export function formatDate(date: string) {
  return toDate(date).toLocaleDateString('en-GB', {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatShortDate(date: string) {
  return toDate(date).toLocaleDateString('en-GB', {
    timeZone,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateParts(date: string) {
  const value = toDate(date)

  return {
    day: value.toLocaleDateString('en-GB', { timeZone, day: '2-digit' }),
    month: value.toLocaleDateString('en-GB', { timeZone, month: 'short' }),
    year: value.toLocaleDateString('en-GB', { timeZone, year: 'numeric' }),
  }
}

export function formatSpeakerNames(names: string[]) {
  if (names.length <= 1) {
    return names.join('')
  }

  return `${names.slice(0, -1).join(', ')} & ${names.slice(-1).join('')}`
}

/**
 * Returns the first letter of the first and the last name, for example "AL" for "Alex Lanz".
 */
export function formatInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.charAt(0) ?? ''
  const last = parts.length > 1 ? (parts.at(-1)?.charAt(0) ?? '') : ''

  return `${first}${last}`.toUpperCase()
}

/**
 * Adds minutes to a time, for example "18:00" and 5 minutes gives "18:05".
 */
export function addMinutes(time: string, minutes: number) {
  const [hours = 0, mins = 0] = time.split(':').map(Number)
  const total = hours * 60 + mins + minutes

  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/**
 * Returns the start time of a talk. The first talk starts 15 minutes after the
 * start of the event, and every further talk starts 35 minutes after the one before.
 */
export function formatTalkTime(eventStartTime: string, talkIndex: number) {
  return addMinutes(eventStartTime, 15 + talkIndex * 35)
}

/**
 * Returns the name of the place where the event takes place: the venue, or
 * the host if the event takes place at the host.
 */
export function getVenueName(event: Event) {
  return event.venue.name ?? event.host
}

/**
 * Returns a Google Maps search link for the place of an event.
 */
export function googleMapsUrl(event: Event) {
  const query = `${getVenueName(event)}, ${event.venue.address}, ${event.venue.city}`

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
