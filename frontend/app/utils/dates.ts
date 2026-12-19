/** Mise en forme des dates, toujours à l'heure de la France métropolitaine. */

const timeZone = 'Europe/Paris'

const matchFormat = new Intl.DateTimeFormat('fr-FR', {
  timeZone,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

const newsFormat = new Intl.DateTimeFormat('fr-FR', { timeZone, day: '2-digit', month: 'short' })

const longFormat = new Intl.DateTimeFormat('fr-FR', { timeZone, day: 'numeric', month: 'long' })

function partsOf(format: Intl.DateTimeFormat, date: string) {
  const parts = format.formatToParts(new Date(date))
  return (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? ''
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** « Sam. 16 » et « janv. · 20h30 », pour les listes de rencontres. */
export function matchDateParts(startsAt: string) {
  const part = partsOf(matchFormat, startsAt)

  return {
    day: `${capitalize(part('weekday'))} ${part('day')}`,
    time: `${part('month')} · ${Number(part('hour'))}h${part('minute')}`,
  }
}

/** « Sam. 16 janv. · 20h30 » */
export function formatMatchDate(startsAt: string) {
  const { day, time } = matchDateParts(startsAt)
  return `${day} ${time}`
}

/** « 24 » et « janv. », pour la liste des actus. */
export function newsDateParts(date: string) {
  const part = partsOf(newsFormat, date)
  return { day: part('day'), month: part('month') }
}

/** « 10 janvier », « 1er février » */
export function formatLongDate(date: string) {
  const part = partsOf(longFormat, date)
  const day = part('day') === '1' ? '1er' : part('day')
  return `${day} ${part('month')}`
}

const fullFormat = new Intl.DateTimeFormat('fr-FR', { timeZone, day: 'numeric', month: 'long', year: 'numeric' })

/** « 19 décembre 2026 » */
export function formatFullDate(date: string) {
  return fullFormat.format(new Date(date)).replace(/^1 /, '1er ')
}
