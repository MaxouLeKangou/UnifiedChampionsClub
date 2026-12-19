/** Noms courts pour les types générés par « sanity typegen ». */
import type { GamePageQueryResult, LandingQueryResult, SettingsQueryResult } from './sanity.types'

export type HomepageContent = NonNullable<LandingQueryResult['homepage']>
export type HeroContent = NonNullable<HomepageContent['hero']>
export type ClubContent = NonNullable<HomepageContent['club']>
export type JoinContent = NonNullable<HomepageContent['join']>
export type GameDayContent = NonNullable<HomepageContent['gameDay']>
export type NewsSectionContent = NonNullable<HomepageContent['newsSection']>
export type ShopSectionContent = NonNullable<HomepageContent['shopSection']>
export type ProductContent = LandingQueryResult['products'][number]
export type StatContent = HomepageContent['stats'][number]

export type GameCard = LandingQueryResult['games'][number]
export type NewsEntry = LandingQueryResult['news'][number]
export type UpcomingMatch = LandingQueryResult['matches'][number]
export type SettingsContent = NonNullable<SettingsQueryResult>

export type GamePageContent = NonNullable<GamePageQueryResult['game']>
export type SquadContent = GamePageContent['squads'][number]
export type PlayerContent = SquadContent['players'][number]

/** Une image telle que la renvoient les requêtes. */
export interface ImageField {
  asset: string | null
  crop?: { top?: number, bottom?: number, left?: number, right?: number } | null
  hotspot?: { x?: number, y?: number, width?: number, height?: number } | null
  alt?: string
}
