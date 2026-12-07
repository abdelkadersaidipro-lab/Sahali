import { seeded } from './activity'
import type { Localized } from './types'

/** Citizen submissions (complaints, suggestions, ratings) — stored in the browser only. */

export type RequestKind = 'complaint' | 'suggestion' | 'rating'

export interface CitizenRequest {
  id: string
  kind: RequestKind
  wilaya: number
  sectorId: string
  service: string
  rating: number | null
  text: string
  anonymous: boolean
  createdAt: string
}

export type TrackStep = { key: 'received' | 'forwarded' | 'processing' | 'done'; date?: string; etaDays?: number; state: 'done' | 'current' }

const STORAGE_KEY = 'sahli.requests'

export const TRACKING_RE = /^SH-(\d{2})-(\d{2})-(\d{4})$/

export function loadRequests(): CitizenRequest[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CitizenRequest[]
  } catch {
    return []
  }
}

export function saveRequest(req: CitizenRequest) {
  const all = [req, ...loadRequests()].slice(0, 50)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  } catch {
    // Storage blocked: the tracking number still works for this session's display.
  }
}

/** "SH-16-26-4821": wilaya code, two-digit year, four random digits. */
export function newTrackingId(wilaya: number, now = new Date()) {
  const yy = String(now.getFullYear()).slice(-2)
  const rand = String(Math.floor(1000 + Math.random() * 9000))
  return `SH-${String(wilaya).padStart(2, '0')}-${yy}-${rand}`
}

const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000)

/**
 * Timeline for a tracking number. Own submissions are looked up in storage; any other
 * well-formed number gets a deterministic mock timeline. Returns null if malformed.
 */
export function trackRequest(rawId: string, today = new Date()): TrackStep[] | null {
  const id = rawId.trim().toUpperCase()
  const m = TRACKING_RE.exec(id)
  if (!m) return null

  const own = loadRequests().find((r) => r.id === id)
  if (own) {
    const created = new Date(own.createdAt)
    const ageDays = (today.getTime() - created.getTime()) / 86_400_000
    if (ageDays < 1) return [{ key: 'received', date: own.createdAt, state: 'current' }]
    return [
      { key: 'received', date: own.createdAt, state: 'done' },
      { key: 'forwarded', date: addDays(created, 1).toISOString(), state: 'done' },
      { key: 'processing', etaDays: 7, state: 'current' },
    ]
  }

  const rnd = seeded(Number(m[3]) + Number(m[1]) * 10_000)
  const received = addDays(today, -(2 + Math.floor(rnd() * 12)))
  const forwarded = addDays(received, 1 + Math.floor(rnd() * 2))
  const steps: TrackStep[] = [
    { key: 'received', date: received.toISOString(), state: 'done' },
    { key: 'forwarded', date: forwarded.toISOString(), state: 'done' },
  ]
  if (rnd() < 0.3) steps.push({ key: 'done', date: addDays(forwarded, 3).toISOString(), state: 'done' })
  else steps.push({ key: 'processing', etaDays: 3 + Math.floor(rnd() * 8), state: 'current' })
  return steps
}

/** Demo timeline matching the design (SH-16-26-4821). */
export const DEMO_TRACKING_ID = 'SH-16-26-4821'
export const demoTimeline: TrackStep[] = [
  { key: 'received', date: '2026-12-02T09:00:00Z', state: 'done' },
  { key: 'forwarded', date: '2026-12-04T09:00:00Z', state: 'done' },
  { key: 'processing', etaDays: 7, state: 'current' },
]

export interface RecentRating {
  service: Localized
  wilaya: number
  sectorId: string
  rating: number
}

export const recentRatings: RecentRating[] = [
  { service: { ar: 'مصلحة جوازات السفر', fr: 'Service des passeports' }, wilaya: 16, sectorId: 'civil', rating: 4 },
  { service: { ar: 'منصة PROGRES', fr: 'Plateforme PROGRES' }, wilaya: 25, sectorId: 'higher', rating: 3 },
  { service: { ar: 'الجزائرية للمياه', fr: 'Algérienne des Eaux' }, wilaya: 31, sectorId: 'utilities', rating: 2 },
]
