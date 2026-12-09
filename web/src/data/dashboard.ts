import { seeded, wilayaStats } from './activity'

/** Mock dashboard figures (brief §9: statistics are illustrative, not real). */

export type Period = 'week' | 'month' | 'year'

/** Requests (official-link opens) per sector for one month (22 sectors, sum ≈ 136.600). */
const sectorRequestsMonth: Record<string, number> = {
  civil: 15085, higher: 12827, jobs: 11698, utilities: 10810, housing: 8659, social: 8204,
  tax: 7411, transport: 7304, education: 7250, business: 6360, health: 5562, justice: 5014,
  foreign: 4153, culture: 3092, tourism: 2312, agriculture: 2256,
  commune: 6920, industry: 4870, defense: 2610, investment: 1930, elections: 1320, statistics: 940,
}

const complaintsMonth = { done: 328, progress: 126, new: 74 }

/** Complaints per month, January → December 2026. */
export const monthlyComplaints = [209, 338, 380, 393, 330, 359, 363, 374, 532, 481, 476, 493]

const periodFactor: Record<Period, number> = { week: 0.24, month: 1, year: 11.4 }
const periodDelta: Record<Period, { requests: number; complaints: number }> = {
  week: { requests: 3, complaints: -2 },
  month: { requests: 11, complaints: -4 },
  year: { requests: 27, complaints: 9 },
}

export interface DashboardData {
  totalRequests: number
  requestsDelta: number
  complaints: { done: number; progress: number; new: number; total: number }
  complaintsDelta: number
  processingRate: number
  avgProcessingDays: number
  satisfaction: number
  ratingsCount: number
  bySector: { sectorId: string; value: number }[]
  topWilayas: { code: number; value: number }[]
}

/**
 * Builds the figures for a period. `refresh` > 0 adds a small deterministic jitter
 * so the "تحديث الأرقام" button visibly changes the numbers.
 */
export function getDashboard(period: Period, refresh = 0): DashboardData {
  const f = periodFactor[period]
  const rnd = seeded(refresh * 131 + 7)
  const jitter = (n: number) => (refresh ? Math.round(n * (1 + (rnd() - 0.4) * 0.06)) : Math.round(n))

  const bySector = Object.entries(sectorRequestsMonth)
    .map(([sectorId, v]) => ({ sectorId, value: jitter(v * f) }))
    .sort((a, b) => b.value - a.value)
  const totalRequests = bySector.reduce((n, s) => n + s.value, 0)

  const done = jitter(complaintsMonth.done * f)
  const progress = jitter(complaintsMonth.progress * f)
  const fresh = jitter(complaintsMonth.new * f)
  const total = done + progress + fresh

  const topWilayas = Object.values(wilayaStats)
    .map((w) => ({ code: w.code, value: jitter(w.requests * f) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  return {
    totalRequests,
    requestsDelta: periodDelta[period].requests,
    complaints: { done, progress, new: fresh, total },
    complaintsDelta: periodDelta[period].complaints,
    processingRate: Math.round((done / total) * 100),
    avgProcessingDays: 6,
    satisfaction: refresh ? Math.round((3.7 + rnd() * 0.2) * 10) / 10 : 3.8,
    ratingsCount: jitter(1795 * f),
    bySector,
    topWilayas,
  }
}
