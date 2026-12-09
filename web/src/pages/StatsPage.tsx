import {
  BarChart3,
  ChevronLeft,
  Database,
  ExternalLink,
  Globe,
  Hospital,
  LayoutGrid,
  MapPin,
  MonitorSmartphone,
  Phone,
  RefreshCw,
  Table2,
  Trash2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { useApp } from '../app/AppContext'
import { Container, PageHeader, Segmented } from '../components/ui'
import { wilayaStats } from '../data/activity'
import { getDashboard, monthlyComplaints, type Period } from '../data/dashboard'
import { emergencyNumbers, hospitals, loadIncidents } from '../data/emergency'
import { loadRequests } from '../data/requests'
import { sectors } from '../data/sectors'
import { services, servicesBySector } from '../data/services'
import { pick, type Region } from '../data/types'
import { findWilaya, wilayas } from '../data/wilayas'
import { formatDate, formatNumber, monthNames, percentSign, type StringKey } from '../i18n/strings'

const card = 'rounded-3xl border border-line bg-surface p-5 sm:p-6'

export function StatsPage() {
  const { lang, t, notify } = useApp()
  const [period, setPeriod] = useState<Period>('month')
  const [refresh, setRefresh] = useState(0)
  const [updatedAt, setUpdatedAt] = useState(() => new Date())
  const data = useMemo(() => getDashboard(period, refresh), [period, refresh])
  const num = (n: number, d = 0) => formatNumber(lang, n, d)
  const pct = percentSign(lang)

  const periods: { id: Period; label: string }[] = [
    { id: 'week', label: t('period.week') },
    { id: 'month', label: t('period.month') },
    { id: 'year', label: t('period.year') },
  ]

  return (
    <Container className="pb-14">
      <StatsTabs />
      <PageHeader
        title={t('dash.title')}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            {t('dash.updated', { date: formatDate(lang, updatedAt, true) })}
            <span className="rounded-md bg-gold-soft px-2 py-0.5 text-xs font-semibold text-gold-ink">{t('dash.demo')}</span>
          </span>
        }
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Segmented variant="track" options={periods} value={period} onChange={setPeriod} label={t('dash.title')} />
            <button
              type="button"
              onClick={() => {
                setRefresh((r) => r + 1)
                setUpdatedAt(new Date())
                notify(t('dash.refreshed'))
              }}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white transition hover:bg-brand-hover"
            >
              <RefreshCw className="h-4 w-4" />
              {t('dash.refresh')}
            </button>
          </div>
        }
      />

      {/* KPI tiles */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Kpi label={t('kpi.requests')} value={num(data.totalRequests)} delta={data.requestsDelta} goodWhenUp />
        <Kpi label={t('kpi.complaints')} value={num(data.complaints.total)} delta={data.complaintsDelta} goodWhenUp={false} />
        <Kpi
          label={t('kpi.processing')}
          value={`${data.processingRate}${pct}`}
          sub={t('kpi.processingSub', { days: String(data.avgProcessingDays) })}
        />
        <Kpi label={t('kpi.satisfaction')} value={`${num(data.satisfaction, 1)} / 5`} sub={t('kpi.ratings', { n: num(data.ratingsCount) })} />
      </div>

      {/* Requests by sector */}
      <SectorBars data={data.bySector} />

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ComplaintStatus complaints={data.complaints} satisfaction={data.satisfaction} />
        <TopWilayas rows={data.topWilayas} />
      </div>

      <MonthlyComplaints />
    </Container>
  )
}

/* ------------------------------ KPI ------------------------------ */

function Kpi({ label, value, delta, goodWhenUp, sub }: { label: string; value: string; delta?: number; goodWhenUp?: boolean; sub?: string }) {
  const { lang, t } = useApp()
  const good = delta !== undefined && (delta >= 0) === goodWhenUp
  return (
    <div className={`${card} !p-4 sm:!p-5`}>
      <p className="text-xs text-muted sm:text-sm">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold tabular-nums sm:text-4xl">{value}</p>
      {delta !== undefined ? (
        <p className={`mt-2 text-xs font-semibold ${good ? 'text-brand' : 'text-dz-red'}`}>
          <span aria-hidden>{delta >= 0 ? '▲' : '▼'}</span> {Math.abs(delta)}
          {percentSign(lang)} <span className="font-normal">{t('kpi.vsPrev')}</span>
        </p>
      ) : (
        <p className="mt-2 text-xs text-muted">{sub}</p>
      )}
    </div>
  )
}

/* ------------------------------ Shared chart card ------------------------------ */

function ChartCard({
  title,
  subtitle,
  table,
  children,
  footer,
}: {
  title: string
  subtitle?: string
  table?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  const { t } = useApp()
  const [asTable, setAsTable] = useState(false)
  return (
    <section className={`${card} mt-5`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        {table && (
          <button
            type="button"
            onClick={() => setAsTable((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-brand"
          >
            {asTable ? <BarChart3 className="h-3.5 w-3.5" /> : <Table2 className="h-3.5 w-3.5" />}
            {asTable ? t('chart.showChart') : t('chart.showTable')}
          </button>
        )}
      </div>
      {asTable ? table : children}
      {footer}
    </section>
  )
}

function DataTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="max-h-96 overflow-auto rounded-xl border border-line">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-surface-2 text-muted">
          <tr>
            <th className="px-4 py-2 text-start font-semibold">{head[0]}</th>
            <th className="px-4 py-2 text-end font-semibold">{head[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([a, b]) => (
            <tr key={a}>
              <td className="px-4 py-2">{a}</td>
              <td className="px-4 py-2 text-end tabular-nums">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ------------------------------ Requests by sector ------------------------------ */

function SectorBars({ data }: { data: { sectorId: string; value: number }[] }) {
  const { lang, t } = useApp()
  const [hover, setHover] = useState<string | null>(null)
  const max = Math.max(...data.map((d) => d.value))
  const name = (id: string) => pick(sectors.find((s) => s.id === id)!.name, lang)

  return (
    <ChartCard
      title={t('chart.bySector')}
      subtitle={t('chart.bySectorSub')}
      table={
        <DataTable
          head={[t('chart.col.sector'), t('chart.col.requests')]}
          rows={data.map((d) => [name(d.sectorId), formatNumber(lang, d.value)])}
        />
      }
    >
      <ul className="space-y-1" onMouseLeave={() => setHover(null)}>
        {data.map((d) => {
          const active = hover === d.sectorId
          return (
            <li
              key={d.sectorId}
              onMouseEnter={() => setHover(d.sectorId)}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-lg px-2 py-1 transition sm:grid-cols-[12rem_minmax(0,1fr)_4rem] ${
                active ? 'bg-surface-2' : ''
              }`}
            >
              <Link to={`/services/${d.sectorId}`} className="truncate text-xs hover:text-brand sm:text-sm">
                {name(d.sectorId)}
              </Link>
              <div className="order-last col-span-2 h-3 overflow-hidden rounded-full bg-surface-2 sm:order-none sm:col-span-1" role="img" aria-label={`${name(d.sectorId)}: ${formatNumber(lang, d.value)}`}>
                <div
                  className={`h-full rounded-full transition-[width,background-color] duration-700 ${active ? 'bg-brand-hover' : 'bg-chart-green'}`}
                  style={{ width: `${(d.value / max) * 100}%` }}
                />
              </div>
              <span className={`text-end text-xs tabular-nums ${active ? 'font-bold text-ink' : 'text-muted'}`}>
                {formatNumber(lang, d.value)}
              </span>
            </li>
          )
        })}
      </ul>
    </ChartCard>
  )
}

/* ------------------------------ Complaint status donut ------------------------------ */

function ComplaintStatus({
  complaints,
  satisfaction,
}: {
  complaints: { done: number; progress: number; new: number; total: number }
  satisfaction: number
}) {
  const { lang, t } = useApp()
  const [hover, setHover] = useState<string | null>(null)
  const segments: { id: 'done' | 'progress' | 'new'; value: number; color: string; key: StringKey }[] = [
    { id: 'done', value: complaints.done, color: 'var(--chart-green)', key: 'status.done' },
    { id: 'progress', value: complaints.progress, color: 'var(--chart-gold)', key: 'status.progress' },
    { id: 'new', value: complaints.new, color: 'var(--chart-red)', key: 'status.new' },
  ]
  const R = 56
  const C = 2 * Math.PI * R
  const GAP = 3
  let offset = 0
  const hovered = segments.find((s) => s.id === hover)

  return (
    <section className={card}>
      <h2 className="mb-5 font-display text-xl font-bold sm:text-2xl">{t('chart.status')}</h2>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-start">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label={t('chart.status')}>
            {segments.map((s) => {
              const len = (s.value / complaints.total) * C
              const el = (
                <circle
                  key={s.id}
                  cx="70"
                  cy="70"
                  r={R}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={hover === s.id ? 20 : 16}
                  strokeDasharray={`${Math.max(len - GAP, 0)} ${C}`}
                  strokeDashoffset={-offset}
                  className="cursor-pointer transition-[stroke-width] duration-200"
                  onMouseEnter={() => setHover(s.id)}
                  onMouseLeave={() => setHover(null)}
                />
              )
              offset += len
              return el
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold tabular-nums">
              {formatNumber(lang, hovered ? hovered.value : complaints.total)}
            </span>
            <span className="text-xs text-muted">{hovered ? t(hovered.key) : t('chart.complaintsUnit')}</span>
          </div>
        </div>
        <ul className="space-y-2.5">
          {segments.map((s) => (
            <li
              key={s.id}
              onMouseEnter={() => setHover(s.id)}
              onMouseLeave={() => setHover(null)}
              className={`flex items-center gap-2.5 rounded-lg px-2 py-1 text-sm transition ${hover === s.id ? 'bg-surface-2' : ''}`}
            >
              <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: s.color }} aria-hidden />
              <span>{t(s.key)}</span>
              <span className="font-bold tabular-nums">{formatNumber(lang, s.value)}</span>
              <span className="text-xs text-muted tabular-nums">
                ({Math.round((s.value / complaints.total) * 100)}
                {percentSign(lang)})
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-sm text-muted">{t('chart.satisfaction')}</p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-4xl font-bold tabular-nums">{formatNumber(lang, satisfaction, 1)}</span>
          <span className="text-muted">/ 5</span>
          <Stars value={satisfaction} />
        </p>
      </div>
    </section>
  )
}

function Stars({ value }: { value: number }) {
  const full = Math.round(value)
  return (
    <span className="text-lg tracking-tight text-gold" aria-hidden>
      {'★'.repeat(full)}
      <span className="text-muted/40">{'★'.repeat(5 - full)}</span>
    </span>
  )
}

/* ------------------------------ Top wilayas ------------------------------ */

function TopWilayas({ rows }: { rows: { code: number; value: number }[] }) {
  const { lang, t, setWilaya } = useApp()
  const max = rows[0]?.value ?? 1
  return (
    <section className={card}>
      <h2 className="mb-5 font-display text-xl font-bold sm:text-2xl">{t('chart.topWilayas')}</h2>
      <ol className="space-y-3.5">
        {rows.map((r) => {
          const w = findWilaya(r.code)
          return (
            <li key={r.code} className="group flex items-center gap-3" title={`${pick(w.name, lang)}: ${formatNumber(lang, r.value)}`}>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-xs font-bold text-brand tabular-nums">
                {r.code}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="truncate font-semibold group-hover:text-brand">{pick(w.name, lang)}</span>
                  <span className="shrink-0 text-muted tabular-nums">
                    {formatNumber(lang, r.value)} {t('chart.requestsUnit')}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-chart-gold transition-[width] duration-700" style={{ width: `${(r.value / max) * 100}%` }} />
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <Link
        to="/map"
        onClick={() => rows[0] && setWilaya(rows[0].code)}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
      >
        {t('chart.viewMap')}
        <ChevronLeft className="h-4 w-4 ltr:rotate-180" />
      </Link>
    </section>
  )
}

/* ------------------------------ Monthly complaints ------------------------------ */

function MonthlyComplaints() {
  const { lang, t } = useApp()
  const [hover, setHover] = useState<number | null>(null)
  const months = monthNames(lang)
  const max = Math.max(...monthlyComplaints)
  const current = monthlyComplaints.length - 1

  return (
    <ChartCard
      title={t('chart.monthly')}
      subtitle="2026"
      table={
        <DataTable
          head={[t('chart.col.month'), t('chart.col.complaints')]}
          rows={monthlyComplaints.map((v, i) => [months[i], formatNumber(lang, v)])}
        />
      }
    >
      <div className="overflow-x-auto">
        <div className="flex h-64 min-w-[36rem] items-end gap-2 border-b border-line sm:gap-4" onMouseLeave={() => setHover(null)}>
          {monthlyComplaints.map((v, i) => {
            const active = hover === i
            const isCurrent = i === current
            return (
              <div
                key={i}
                className="flex h-full flex-1 flex-col items-center justify-end"
                onMouseEnter={() => setHover(i)}
                role="img"
                aria-label={`${months[i]}: ${formatNumber(lang, v)}`}
              >
                <span className={`mb-1 text-[0.7rem] tabular-nums ${active || isCurrent ? 'font-bold text-ink' : 'text-muted'}`}>
                  {formatNumber(lang, v)}
                </span>
                <div
                  className={`w-full max-w-11 rounded-t-md transition-colors ${
                    isCurrent ? 'bg-chart-green' : active ? 'bg-brand/60' : 'bg-chart-soft'
                  }`}
                  style={{ height: `${(v / max) * 85}%` }}
                />
              </div>
            )
          })}
        </div>
        <div className="flex min-w-[36rem] gap-2 pt-2 sm:gap-4">
          {months.map((m, i) => (
            <span key={m} className={`flex-1 text-center text-[0.7rem] ${hover === i ? 'font-bold text-ink' : 'text-muted'}`}>
              {m}
            </span>
          ))}
        </div>
      </div>
    </ChartCard>
  )
}

/* ======================================================================
 * Statistics & data wing — indicators about the platform itself
 * ====================================================================== */

/** Tabs switching between the dashboard and the data wing. */
export function StatsTabs() {
  const { t } = useApp()
  const { pathname } = useLocation()
  const tabs = [
    { to: '/stats', key: 'stats.tab.dashboard' as StringKey },
    { to: '/stats/data', key: 'stats.tab.data' as StringKey },
  ]
  return (
    <nav aria-label={t('nav.stats')} className="pt-6 sm:pt-8">
      <div className="inline-flex rounded-xl border border-line bg-surface p-1">
        {tabs.map((tab) => {
          const active = pathname === tab.to
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? 'page' : undefined}
              className={`rounded-lg px-4 py-2 text-sm transition ${active ? 'bg-brand-soft font-bold text-brand' : 'text-muted hover:text-ink'}`}
            >
              {t(tab.key)}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export function DataPage() {
  const { lang, t, notify } = useApp()
  // Bumped after clearing storage so the counts below are read again.
  const [, setLocalVersion] = useState(0)

  const kpis: { value: number; key: StringKey; icon: LucideIcon; to?: string }[] = [
    { value: services.length, key: 'data.kpi.national', icon: Globe, to: '/services' },
    { value: services.filter((s) => s.online).length, key: 'data.kpi.online', icon: MonitorSmartphone, to: '/services' },
    { value: sectors.length, key: 'data.kpi.sectors', icon: LayoutGrid, to: '/services' },
    { value: wilayas.length, key: 'data.kpi.wilayas', icon: MapPin, to: '/map' },
    { value: hospitals.length, key: 'data.kpi.hospitals', icon: Hospital, to: '/emergency' },
    { value: emergencyNumbers.length, key: 'data.kpi.emergency', icon: Phone, to: '/emergency' },
  ]

  const bySector = sectors
    .map((s) => ({ sectorId: s.id, value: servicesBySector(s.id).length }))
    .sort((a, b) => b.value - a.value)

  const regions = (['north', 'highlands', 'south'] as Region[]).map((region) => {
    const codes = wilayas.filter((w) => w.region === region).map((w) => w.code)
    const stats = codes.map((c) => wilayaStats[c])
    return {
      region,
      count: codes.length,
      requests: stats.reduce((n, s) => n + s.requests, 0),
      satisfaction: stats.reduce((n, s) => n + s.satisfaction, 0) / stats.length,
    }
  })
  const totalRequests = regions.reduce((n, r) => n + r.requests, 0)

  const reqs = loadRequests()
  const local = [
    { key: 'data.local.complaints' as StringKey, value: reqs.filter((r) => r.kind === 'complaint').length, to: '/citizen' },
    { key: 'data.local.suggestions' as StringKey, value: reqs.filter((r) => r.kind === 'suggestion').length, to: '/citizen' },
    { key: 'data.local.ratings' as StringKey, value: reqs.filter((r) => r.kind === 'rating').length, to: '/citizen' },
    { key: 'data.local.incidents' as StringKey, value: loadIncidents().length, to: '/emergency' },
  ]

  const clearLocal = () => {
    try {
      localStorage.removeItem('sahli.requests')
      localStorage.removeItem('sahli.incidents')
    } catch {
      // Storage blocked: nothing to clear.
    }
    setLocalVersion((v) => v + 1)
    notify(t('data.local.cleared'))
  }

  const sources = [
    { id: 'ons', name: services.find((s) => s.id === 'ons')!, desc: t('data.ons') },
    { id: 'bank-of-algeria', name: services.find((s) => s.id === 'bank-of-algeria')!, desc: t('data.boa') },
  ]

  return (
    <Container className="pb-14">
      <StatsTabs />
      <PageHeader title={t('data.title')} subtitle={t('data.sub')} />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <Link key={k.key} to={k.to ?? '/'} className={`${card} !p-4 transition hover:border-brand/40 sm:!p-5`}>
            <k.icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
            <p className="mt-3 font-display text-3xl font-bold tabular-nums sm:text-4xl">{formatNumber(lang, k.value)}</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{t(k.key)}</p>
          </Link>
        ))}
      </div>

      <ServicesBySector data={bySector} />

      <section className={`${card} mt-5`}>
        <h2 className="font-display text-xl font-bold sm:text-2xl">{t('data.regions')}</h2>
        <p className="mt-1 mb-5 text-sm text-muted">{t('data.regionsSub')}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {regions.map((r) => {
            const share = Math.round((r.requests / totalRequests) * 100)
            return (
              <div key={r.region} className="rounded-2xl bg-surface-2 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">{t(`region.${r.region}` as const)}</h3>
                  <span className="text-xs text-muted">{t('data.wilayasN', { n: String(r.count) })}</span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums">{formatNumber(lang, r.requests)}</p>
                <p className="text-xs text-muted">
                  {share}
                  {percentSign(lang)} {t('data.share')}
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface" role="img" aria-label={`${share}${percentSign(lang)}`}>
                  <div className="h-full rounded-full bg-chart-green" style={{ width: `${share}%` }} />
                </div>
                <p className="mt-3 text-sm">
                  {t('data.avgSat')}: <span className="font-bold tabular-nums">{formatNumber(lang, r.satisfaction, 1)} / 5</span>
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className={card}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold sm:text-2xl">{t('data.local')}</h2>
              <p className="mt-1 text-sm text-muted">{t('data.localSub')}</p>
            </div>
            <button
              type="button"
              onClick={clearLocal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-dz-red/40 hover:text-dz-red"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t('data.local.clear')}
            </button>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
            {local.map((l) => (
              <li key={l.key}>
                <Link to={l.to} className="block rounded-2xl bg-surface-2 p-4 text-center transition hover:bg-brand-soft">
                  <p className="font-display text-3xl font-bold tabular-nums">{l.value}</p>
                  <p className="mt-1 text-xs text-muted">{t(l.key)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className="font-display text-xl font-bold sm:text-2xl">{t('data.sources')}</h2>
          <p className="mt-1 text-sm text-muted">{t('data.sourcesSub')}</p>
          <ul className="mt-5 space-y-3">
            {sources.map((s) => (
              <li key={s.id} className="flex items-center gap-3 rounded-2xl bg-surface-2 p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Database className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{pick(s.name.name, lang)}</p>
                  <p className="text-xs text-muted">{s.desc}</p>
                </div>
                <a
                  href={s.name.url ?? undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white transition hover:bg-brand-hover"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t('data.visit')}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  )
}

function ServicesBySector({ data }: { data: { sectorId: string; value: number }[] }) {
  const { lang, t } = useApp()
  const [hover, setHover] = useState<string | null>(null)
  const max = Math.max(...data.map((d) => d.value))
  const name = (id: string) => pick(sectors.find((s) => s.id === id)!.name, lang)
  return (
    <ChartCard
      title={t('data.bySector')}
      subtitle={t('data.bySectorSub')}
      table={<DataTable head={[t('chart.col.sector'), t('data.col.services')]} rows={data.map((d) => [name(d.sectorId), String(d.value)])} />}
    >
      <ul className="grid gap-x-8 gap-y-1 lg:grid-cols-2" onMouseLeave={() => setHover(null)}>
        {data.map((d) => {
          const active = hover === d.sectorId
          return (
            <li
              key={d.sectorId}
              onMouseEnter={() => setHover(d.sectorId)}
              className={`grid grid-cols-[minmax(0,13rem)_minmax(0,1fr)_1.5rem] items-center gap-3 rounded-lg px-2 py-1 transition ${active ? 'bg-surface-2' : ''}`}
            >
              <Link to={`/services/${d.sectorId}`} className="truncate text-xs hover:text-brand sm:text-sm">
                {name(d.sectorId)}
              </Link>
              <div className="h-3 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`${name(d.sectorId)}: ${d.value}`}>
                <div className={`h-full rounded-full ${active ? 'bg-brand-hover' : 'bg-chart-green'}`} style={{ width: `${(d.value / max) * 100}%` }} />
              </div>
              <span className={`text-end text-xs tabular-nums ${active ? 'font-bold text-ink' : 'text-muted'}`}>{d.value}</span>
            </li>
          )
        })}
      </ul>
    </ChartCard>
  )
}
