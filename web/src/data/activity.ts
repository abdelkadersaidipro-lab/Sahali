import { localServices } from './localServices'
import { services } from './services'

/**
 * Mock activity data for the 58 wilayas + approximate geography for the map.
 * Brief §3: "الرسم والمواقع تقريبية، وأرقام النشاط تجريبية" — positions and numbers are illustrative.
 */

export type Activity = 'high' | 'medium' | 'low'

export interface WilayaStats {
  code: number
  activity: Activity
  /** Requests (official-link opens) this month. */
  requests: number
  openComplaints: number
  satisfaction: number
  services: { national: number; local: number }
}

/** Approximate capital coordinates [lon, lat] by wilaya code. */
export const coords: Record<number, [number, number]> = {
  1: [-0.29, 27.87], 2: [1.33, 36.16], 3: [2.87, 33.8], 4: [7.11, 35.88], 5: [6.17, 35.56],
  6: [5.08, 36.75], 7: [5.73, 34.85], 8: [-2.22, 31.62], 9: [2.83, 36.47], 10: [3.9, 36.37],
  11: [5.52, 22.79], 12: [8.12, 35.4], 13: [-1.32, 34.88], 14: [1.32, 35.37], 15: [4.05, 36.71],
  16: [3.06, 36.75], 17: [3.26, 34.67], 18: [5.77, 36.82], 19: [5.41, 36.19], 20: [0.15, 34.83],
  21: [6.91, 36.88], 22: [-0.64, 35.19], 23: [7.77, 36.9], 24: [7.43, 36.46], 25: [6.61, 36.37],
  26: [2.75, 36.26], 27: [0.09, 35.93], 28: [4.54, 35.7], 29: [0.14, 35.4], 30: [5.33, 31.95],
  31: [-0.63, 35.7], 32: [1.02, 33.68], 33: [8.48, 26.48], 34: [4.76, 36.07], 35: [3.48, 36.76],
  36: [8.31, 36.77], 37: [-8.15, 27.67], 38: [1.81, 35.61], 39: [6.86, 33.37], 40: [7.14, 35.43],
  41: [7.95, 36.29], 42: [2.45, 36.59], 43: [6.26, 36.45], 44: [1.97, 36.26], 45: [-0.31, 33.27],
  46: [-1.14, 35.3], 47: [3.67, 32.49], 48: [0.56, 35.74], 49: [0.23, 29.26], 50: [0.95, 21.33],
  51: [5.06, 34.42], 52: [-2.17, 30.13], 53: [2.47, 27.2], 54: [5.77, 19.57], 55: [6.07, 33.1],
  56: [9.48, 24.55], 57: [5.92, 33.95], 58: [2.88, 30.58],
}

/** Simplified national border [lon, lat], clockwise from the Moroccan coast. */
export const outline: [number, number][] = [
  [-2.2, 35.1], [-1.2, 35.4], [-0.6, 35.75], [0.3, 36.0], [1.3, 36.5], [2.4, 36.65], [3.0, 36.8],
  [3.9, 36.92], [5.1, 36.78], [5.8, 36.84], [6.9, 36.95], [7.8, 36.98], [8.62, 36.94],
  [8.25, 36.0], [8.4, 35.2], [7.8, 34.3], [7.55, 33.3], [8.3, 32.6], [9.1, 32.1], [9.6, 30.2],
  [9.85, 29.4], [9.75, 27.8], [9.6, 26.4], [10.25, 25.3], [11.9, 24.0], [11.98, 23.5],
  [7.6, 20.95], [5.8, 19.45], [4.25, 19.15], [3.3, 19.0], [3.15, 19.8], [1.2, 20.75],
  [-4.82, 25.0], [-8.67, 27.3], [-8.67, 28.7], [-7.0, 29.45], [-5.5, 29.75], [-3.6, 30.6],
  [-2.1, 31.4], [-1.2, 32.1], [-1.6, 33.0], [-1.7, 34.2],
]

/** Cities named on the map, with label placement (dx, dy in map units; anchor in LTR terms). */
export const cityLabels: Record<number, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  16: { dx: -6, dy: -16, anchor: 'end' },
  31: { dx: -4, dy: -13, anchor: 'middle' },
  25: { dx: 4, dy: -16, anchor: 'middle' },
  23: { dx: 12, dy: 2, anchor: 'start' },
  19: { dx: 0, dy: 26, anchor: 'middle' },
  30: { dx: 11, dy: 5, anchor: 'start' },
  8: { dx: 11, dy: 5, anchor: 'start' },
  1: { dx: 11, dy: 5, anchor: 'start' },
  11: { dx: 11, dy: 5, anchor: 'start' },
}

const HIGH = new Set([16, 31, 25, 19, 23, 15, 9, 6, 35, 13])
const LOW = new Set([1, 8, 20, 32, 33, 37, 38, 40, 45, 49, 50, 52, 53, 54, 56, 58, 12, 24, 36, 41, 4, 51])

/** Fixed figures for the most active wilayas (kept consistent with the dashboard). */
const FIXED: Record<number, Partial<WilayaStats>> = {
  16: { requests: 9179, openComplaints: 17, satisfaction: 4.8 },
  31: { requests: 8557 },
  25: { requests: 6342 },
  19: { requests: 5507 },
  15: { requests: 4123 },
  23: { requests: 4043 },
}

/** Small deterministic PRNG so the mock data is stable between reloads. */
export function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function build(code: number): WilayaStats {
  const rnd = seeded(code * 977)
  const activity: Activity = HIGH.has(code) ? 'high' : LOW.has(code) ? 'low' : 'medium'
  const range = { high: [3200, 4000], medium: [1200, 3000], low: [180, 1100] }[activity]
  const requests = Math.round(range[0] + rnd() * (range[1] - range[0]))
  const base: WilayaStats = {
    code,
    activity,
    requests,
    openComplaints: Math.max(1, Math.round(requests * (0.0012 + rnd() * 0.0016))),
    satisfaction: Math.round((3.1 + rnd() * 1.6) * 10) / 10,
    services: { national: services.length, local: localServices.length },
  }
  return { ...base, ...FIXED[code] }
}

export const wilayaStats: Record<number, WilayaStats> = Object.fromEntries(
  Object.keys(coords).map((c) => [Number(c), build(Number(c))]),
)

export const activityCounts = (['high', 'medium', 'low'] as Activity[]).map((level) => ({
  level,
  count: Object.values(wilayaStats).filter((w) => w.activity === level).length,
}))

/* ---------- Projection (equirectangular, corrected for ~28° latitude) ---------- */

const LON_MIN = -9.2
const LON_MAX = 12.4
const LAT_MIN = 18.6
const LAT_MAX = 37.6
const X_FACTOR = Math.cos((28 * Math.PI) / 180)
const SCALE = 40

export const MAP_WIDTH = Math.round((LON_MAX - LON_MIN) * X_FACTOR * SCALE)
export const MAP_HEIGHT = Math.round((LAT_MAX - LAT_MIN) * SCALE)

export function project([lon, lat]: [number, number]) {
  return { x: (lon - LON_MIN) * X_FACTOR * SCALE, y: (LAT_MAX - lat) * SCALE }
}

export const outlinePath =
  outline.map((p, i) => {
    const { x, y } = project(p)
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ') + ' Z'

/** Latitudes of the decorative dashed lines separating North / High Plateaus / South. */
export const regionLines = [35.0, 33.4].map((lat) => project([0, lat]).y)
