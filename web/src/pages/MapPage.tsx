import { Search } from 'lucide-react'
import { useMemo, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../app/AppContext'
import { Container, PageHeader, Segmented } from '../components/ui'
import {
  activityCounts,
  coords,
  cityLabels,
  MAP_HEIGHT,
  MAP_WIDTH,
  outlinePath,
  project,
  regionLines,
  wilayaStats,
  type Activity,
} from '../data/activity'
import { pick, type Region } from '../data/types'
import { findWilaya, pad, wilayas } from '../data/wilayas'
import { formatNumber } from '../i18n/strings'

type RegionFilter = 'all' | Region

const dotFill: Record<Activity, string> = {
  high: 'var(--chart-green)',
  medium: 'var(--chart-gold)',
  low: 'var(--surface)',
}

export function MapPage() {
  const { lang, t, wilaya, setWilaya } = useApp()
  const navigate = useNavigate()
  const [region, setRegion] = useState<RegionFilter>('all')
  const [selected, setSelected] = useState(wilaya)
  const [hovered, setHovered] = useState<number | null>(null)
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () => new Set(wilayas.filter((w) => region === 'all' || w.region === region).map((w) => w.code)),
    [region],
  )

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return wilayas
      .filter((w) =>
        /^\d+$/.test(q)
          ? pad(w.code).startsWith(q) || String(w.code).startsWith(q)
          : w.name.ar.includes(q) || w.name.fr.toLowerCase().includes(q),
      )
      .slice(0, 6)
  }, [query])

  const choose = (code: number) => {
    setSelected(code)
    setQuery('')
  }

  const regions: { id: RegionFilter; label: string }[] = [
    { id: 'all', label: t('filter.all') },
    { id: 'north', label: t('region.north') },
    { id: 'highlands', label: t('region.highlands') },
    { id: 'south', label: t('region.south') },
  ]

  const w = findWilaya(selected)
  const stats = wilayaStats[selected]
  const hoverInfo = hovered ? { w: findWilaya(hovered), s: wilayaStats[hovered], p: project(coords[hovered]) } : null

  const onDotKey = (e: KeyboardEvent, code: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      choose(code)
    }
  }

  // Draw the selected wilaya last so its ring sits on top.
  const order = Object.keys(coords).map(Number).sort((a, b) => (a === selected ? 1 : b === selected ? -1 : 0))

  return (
    <Container className="pb-14">
      <PageHeader
        title={t('map.title')}
        subtitle={t('map.sub')}
        action={<Segmented options={regions} value={region} onChange={setRegion} label={t('map.legend')} />}
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-6">
        {/* Side panel: search, wilaya card, legend */}
        <div className="space-y-4">
          <div className="relative rounded-3xl border border-line bg-surface p-4">
            <label className="flex h-12 items-center gap-2 rounded-xl border border-line bg-surface-2 px-4">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && matches[0] && choose(matches[0].code)}
                placeholder={t('map.search')}
                aria-label={t('map.search')}
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
            </label>
            {query.trim() && (
              <ul className="animate-fade absolute inset-x-4 top-full z-20 -mt-2 overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
                {matches.length === 0 ? (
                  <li className="px-4 py-3 text-sm text-muted">{t('map.noResult')}</li>
                ) : (
                  matches.map((m) => (
                    <li key={m.code}>
                      <button
                        type="button"
                        onClick={() => choose(m.code)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-start text-sm hover:bg-surface-2"
                      >
                        <span className="w-6 text-xs text-muted tabular-nums">{pad(m.code)}</span>
                        <span className="flex-1">{pick(m.name, lang)}</span>
                        <ActivityDot level={wilayaStats[m.code].activity} />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          <article className="overflow-hidden rounded-3xl border border-line bg-surface" aria-live="polite">
            <div className="pattern-stars bg-brand-deep px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-white/80">
                  {t('map.code', { code: String(w.code), region: t(`region.${w.region}` as const) })}
                </p>
                <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-deep">
                  {t(`activity.${stats.activity}` as const)}
                </span>
              </div>
              <h2 className="mt-2 font-display text-4xl font-bold">{pick(w.name, lang)}</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 p-5">
              <Stat label={t('map.requests')} value={formatNumber(lang, stats.requests)} />
              <Stat label={t('map.complaints')} value={formatNumber(lang, stats.openComplaints)} />
              <Stat label={t('map.satisfaction')} value={`${formatNumber(lang, stats.satisfaction, 1)} / 5`} />
              <Stat
                label={t('map.services')}
                value={String(stats.services.national + stats.services.local)}
                sub={t('map.servicesSub', { national: String(stats.services.national), local: String(stats.services.local) })}
              />
              <button
                type="button"
                onClick={() => {
                  setWilaya(selected)
                  navigate('/', { state: { section: 'local' } })
                }}
                className="h-12 rounded-xl bg-brand text-sm font-bold text-white transition hover:bg-brand-hover"
              >
                {t('map.wilayaServices')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setWilaya(selected)
                  navigate('/citizen')
                }}
                className="h-12 rounded-xl border border-line bg-surface text-sm font-semibold transition hover:border-brand/40 hover:text-brand"
              >
                {t('map.complain')}
              </button>
            </div>
          </article>

          <div className="rounded-3xl border border-line bg-surface p-5">
            <h2 className="mb-3 font-display text-lg font-bold">{t('map.legend')}</h2>
            <ul className="space-y-2.5">
              {activityCounts.map(({ level, count }) => (
                <li key={level} className="flex items-center gap-2.5 text-sm">
                  <ActivityDot level={level} />
                  <span>{t(`legend.${level}` as const)}</span>
                  <span className="text-muted tabular-nums">({count})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Map */}
        <figure className="order-first rounded-3xl border border-line bg-surface p-3 sm:p-6 lg:order-none">
          <div className="relative mx-auto max-w-[44rem]">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="h-auto w-full"
              role="group"
              aria-label={t('map.label', { n: String(visible.size) })}
              direction="ltr"
            >
              <defs>
                <pattern id="map-stars" width="44" height="44" patternUnits="userSpaceOnUse">
                  <g fill="none" stroke="var(--chart-green)" strokeOpacity="0.12" strokeWidth="1">
                    <rect x="15" y="15" width="14" height="14" />
                    <rect x="15" y="15" width="14" height="14" transform="rotate(45 22 22)" />
                  </g>
                </pattern>
              </defs>

              <text x={MAP_WIDTH * 0.3} y={28} fontSize="15" fill="var(--muted)" textAnchor="middle">
                {t('map.sea')}
              </text>
              {regionLines.map((y) => (
                <line key={y} x1={MAP_WIDTH * 0.2} x2={MAP_WIDTH * 0.95} y1={y} y2={y} stroke="var(--muted)" strokeOpacity="0.35" strokeDasharray="6 6" />
              ))}
              <path d={outlinePath} fill="var(--map-fill)" />
              <path d={outlinePath} fill="url(#map-stars)" stroke="var(--chart-green)" strokeWidth="2.5" strokeLinejoin="round" />

              {order.map((code) => {
                const { x, y } = project(coords[code])
                const s = wilayaStats[code]
                const on = visible.has(code)
                const isSel = code === selected
                const name = pick(findWilaya(code).name, lang)
                return (
                  <g
                    key={code}
                    role="button"
                    tabIndex={on ? 0 : -1}
                    aria-label={`${pad(code)} ${name} — ${t(`activity.${s.activity}` as const)}`}
                    aria-pressed={isSel}
                    onClick={() => on && choose(code)}
                    onKeyDown={(e) => on && onDotKey(e, code)}
                    onMouseEnter={() => on && setHovered(code)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => on && setHovered(code)}
                    onBlur={() => setHovered(null)}
                    className={`outline-none transition-opacity ${on ? 'cursor-pointer' : 'pointer-events-none'}`}
                    opacity={on ? 1 : 0.15}
                  >
                    {/* Larger invisible hit target */}
                    <circle cx={x} cy={y} r="13" fill="transparent" />
                    {isSel && <circle cx={x} cy={y} r="14" fill="var(--surface)" stroke="var(--chart-red)" strokeWidth="4" />}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSel ? 9 : hovered === code ? 8.5 : 6.5}
                      fill={dotFill[s.activity]}
                      stroke={s.activity === 'low' ? 'var(--map-low)' : 'var(--surface)'}
                      strokeWidth={s.activity === 'low' ? 2.5 : 2}
                    />
                    {cityLabels[code] && (
                      <text
                        x={x + cityLabels[code].dx}
                        y={y + cityLabels[code].dy}
                        textAnchor={cityLabels[code].anchor}
                        fontSize="17"
                        fontWeight="700"
                        fill="var(--ink)"
                        stroke="var(--map-fill)"
                        strokeWidth="4"
                        paintOrder="stroke"
                        className="pointer-events-none select-none"
                      >
                        {name}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>

            {hoverInfo && (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl bg-ink px-3 py-2 text-xs whitespace-nowrap text-bg shadow-lg"
                style={{ left: `${(hoverInfo.p.x / MAP_WIDTH) * 100}%`, top: `${(hoverInfo.p.y / MAP_HEIGHT) * 100}%` }}
              >
                <p className="font-bold">
                  {pad(hoverInfo.w.code)} — {pick(hoverInfo.w.name, lang)}
                </p>
                <p className="opacity-80">
                  {t(`activity.${hoverInfo.s.activity}` as const)} · {formatNumber(lang, hoverInfo.s.requests)} {t('chart.requestsUnit')}
                </p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted">{t('map.note')}</figcaption>
        </figure>
      </div>
    </Container>
  )
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums sm:text-3xl">
        {value}
      </p>
      {sub && <p className="mt-1 text-[0.7rem] text-muted">{sub}</p>}
    </div>
  )
}

function ActivityDot({ level }: { level: Activity }) {
  return (
    <span
      aria-hidden
      className="inline-block h-3.5 w-3.5 shrink-0 rounded-full"
      style={{
        background: dotFill[level],
        boxShadow: level === 'low' ? 'inset 0 0 0 2.5px var(--map-low)' : undefined,
      }}
    />
  )
}
