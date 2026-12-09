import type { LucideIcon } from 'lucide-react'

export type Lang = 'ar' | 'fr' | 'en' | 'ber'

/** Data names exist in Arabic and French; English and Tamazight fall back to French. */
export type Localized = { ar: string; fr: string }

export type Region = 'north' | 'highlands' | 'south'

export interface Sector {
  id: string
  name: Localized
  desc: Localized
  icon: LucideIcon
}

export interface Service {
  id: string
  sectorId: string
  name: Localized
  provider: Localized
  /** Official link; `null` while the official address is still being verified. */
  url: string | null
  /** True for online platforms where the procedure itself can be done. */
  online?: boolean
  keywords: string[]
  popular?: boolean
  /** Short card title on the sector page (defaults to `name`). */
  short?: Localized
  /** Card description on the sector page (defaults to `provider`). */
  desc?: Localized
  /** Card icon (defaults to the sector icon). */
  icon?: LucideIcon
}

export interface Wilaya {
  code: number
  name: Localized
  region: Region
}

export interface LocalService {
  id: string
  sectorId: string
  name: Localized
  desc: Localized
  icon: LucideIcon
}

export const pick = (value: Localized, lang: Lang) => (lang === 'ar' ? value.ar : value.fr)
