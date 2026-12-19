/** Libellés et icônes des actus, d'après les valeurs du Studio. */
import type { IconName } from '../../config/icons'
import type { NewsEntry } from '../types/content'

export const newsKinds: Record<NewsEntry['kind'], { label: string, icon: IconName }> = {
  applications: { label: 'Candidatures', icon: 'user-plus' },
  tournament: { label: 'Tournoi', icon: 'trophy' },
  event: { label: 'Événement', icon: 'calendar-days' },
  openDay: { label: 'Portes ouvertes', icon: 'academic-cap' },
  result: { label: 'Résultat', icon: 'flag' },
}

export const newsStatuses: Record<NewsEntry['status'], string> = {
  open: 'Ouvert',
  registration: 'Inscriptions',
  upcoming: 'À venir',
  finished: 'Terminé',
}
