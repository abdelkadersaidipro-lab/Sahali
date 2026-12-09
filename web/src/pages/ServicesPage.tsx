import { ChevronLeft, FileText, Hospital, Info, LayoutGrid, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useApp } from '../app/AppContext'
import { servicesPath } from '../app/navigation'
import { LocalCard, NationalCard } from '../components/ServiceCards'
import { Container } from '../components/ui'
import { hospitals } from '../data/emergency'
import { localServices } from '../data/localServices'
import { findSector, sectors } from '../data/sectors'
import { searchServices, servicesBySector } from '../data/services'
import { pick, type LocalService, type Service } from '../data/types'
import { serviceCount } from '../i18n/strings'

type Kind = 'all' | 'national' | 'local'

type Item = { kind: 'national'; service: Service } | { kind: 'local'; service: LocalService }

function matchesLocal(s: LocalService, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [s.name.ar, s.name.fr, s.desc.ar, s.desc.fr].join(' ').toLowerCase()
  return q.split(/[\s،,]+/).filter(Boolean).every((part) => haystack.includes(part))
}

export function ServicesPage() {
  const { sectorId } = useParams()
  if (sectorId && !findSector(sectorId)) return <Navigate to={servicesPath()} replace />
  // Keyed so search and filter reset when switching sector.
  return <SectorView key={sectorId ?? 'all'} sectorId={sectorId} />
}

function SectorView({ sectorId }: { sectorId?: string }) {
  const { lang, t } = useApp()
  const sector = findSector(sectorId)
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<Kind>('all')

  const items = useMemo<Item[]>(() => {
    const national: Item[] =
      kind === 'local' ? [] : searchServices(query, sectorId ?? null).map((s) => ({ kind: 'national', service: s }))
    const local: Item[] =
      kind === 'national'
        ? []
        : localServices
            .filter((s) => (!sectorId || s.sectorId === sectorId) && matchesLocal(s, query))
            .map((s) => ({ kind: 'local', service: s }))
    return [...national, ...local]
  }, [kind, query, sectorId])

  // Cross-links to the procedures guide and hospital directory where relevant.
  const related =
    sectorId === 'civil' || sectorId === 'commune'
      ? { to: '/guide', icon: FileText, text: t('tools.guide.desc'), cta: t('tools.guide.cta') }
      : sectorId === 'health'
        ? { to: '/emergency', icon: Hospital, text: t('hospitals.sub', { n: String(hospitals.length) }), cta: t('hospitals.title') }
        : null

  const title = sector ? pick(sector.name, lang) : t('services.allTitle')
  const subtitle = sector ? pick(sector.desc, lang) : t('services.allSub')
  const Icon = sector?.icon ?? LayoutGrid

  const filters: { id: Kind; label: string }[] = [
    { id: 'all', label: t('filter.all') },
    { id: 'national', label: t('filter.national') },
    { id: 'local', label: t('filter.local') },
  ]

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="py-8 sm:py-10">
          <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link to="/" className="hover:text-brand">{t('nav.home')}</Link>
            <ChevronLeft className="h-3.5 w-3.5 ltr:rotate-180" />
            <Link to={servicesPath()} className={sector ? 'hover:text-brand' : 'font-semibold text-brand'}>
              {t('nav.services')}
            </Link>
            {sector && (
              <>
                <ChevronLeft className="h-3.5 w-3.5 ltr:rotate-180" />
                <span className="font-semibold text-brand" aria-current="page">{title}</span>
              </>
            )}
          </nav>

          <div className="mt-6 flex items-start gap-4 sm:items-center sm:gap-5">
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand sm:h-16 sm:w-16">
              <Icon className="h-7 w-7" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-3xl leading-tight font-bold sm:text-[2.6rem]">{title}</h1>
              <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <label className="flex h-12 w-full items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 sm:w-[26rem]">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={sector ? t('services.search') : t('services.searchAll')}
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
            </label>
            <div role="group" className="flex gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={kind === f.id}
                  onClick={() => setKind(f.id)}
                  className={`h-11 rounded-full px-5 text-sm transition ${
                    kind === f.id
                      ? 'bg-brand font-semibold text-white'
                      : 'border border-line bg-surface text-ink hover:border-brand/40'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="ms-auto text-sm text-muted" aria-live="polite">
              {serviceCount(lang, items.length)}
            </span>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container className="grid gap-6 lg:grid-cols-[18.75rem_minmax(0,1fr)] lg:gap-8">
          <SectorNav activeId={sectorId} />
          <div>
            {related && (
              <Link
                to={related.to}
                className="mb-5 flex items-center gap-3 rounded-2xl border border-brand/20 bg-brand-soft px-5 py-4 text-sm transition hover:border-brand/50"
              >
                <related.icon className="h-5 w-5 shrink-0 text-brand" />
                <span className="flex-1">{related.text}</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand">
                  {related.cta}
                  <ChevronLeft className="h-4 w-4 ltr:rotate-180" />
                </span>
              </Link>
            )}
            {items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center text-sm text-muted">
                {t('services.empty')}
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {items.map((item) =>
                  item.kind === 'national' ? (
                    <NationalCard key={item.service.id} service={item.service} />
                  ) : (
                    <LocalCard key={item.service.id} service={item.service} />
                  ),
                )}
              </div>
            )}
            <p className="mt-6 flex items-start gap-3 rounded-xl bg-gold-soft px-4 py-3.5 text-sm text-gold-ink">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {t('services.note')}
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}

function SectorNav({ activeId }: { activeId?: string }) {
  const { lang, t } = useApp()
  const activePillRef = useRef<HTMLAnchorElement>(null)

  // Bring the active sector pill into view in the mobile scroller.
  useEffect(() => {
    activePillRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [activeId])
  const all = { id: undefined, icon: LayoutGrid, label: t('services.allTitle'), count: sectors.reduce((n, s) => n + servicesBySector(s.id).length, 0) }
  const entries = [
    all,
    ...sectors.map((s) => ({ id: s.id, icon: s.icon, label: pick(s.name, lang), count: servicesBySector(s.id).length })),
  ]

  return (
    <>
      {/* Mobile / tablet: horizontally scrollable sector pills */}
      <nav aria-label={t('services.sidebar')} className="-mx-4 overflow-x-auto px-4 pb-1 lg:hidden">
        <ul className="flex w-max gap-2">
          {entries.map((e) => {
            const active = e.id === activeId
            return (
              <li key={e.id ?? 'all'}>
                <Link
                  to={servicesPath(e.id)}
                  aria-current={active ? 'page' : undefined}
                  ref={active ? activePillRef : undefined}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition ${
                    active ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-ink hover:border-brand/40'
                  }`}
                >
                  <e.icon className="h-4 w-4" strokeWidth={1.8} />
                  {e.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Desktop: sidebar */}
      <aside className="hidden lg:block">
        <nav
          aria-label={t('services.sidebar')}
          className="sticky top-24 rounded-2xl border border-line bg-surface p-4"
        >
          <h2 className="mb-3 px-2 font-display text-lg font-bold">{t('services.sidebar')}</h2>
          <ul className="space-y-1">
            {entries.map((e) => {
              const active = e.id === activeId
              return (
                <li key={e.id ?? 'all'}>
                  <Link
                    to={servicesPath(e.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                      active ? 'bg-brand-soft font-bold text-brand' : 'text-ink hover:bg-surface-2'
                    }`}
                  >
                    <e.icon className={`h-4 w-4 shrink-0 ${active ? '' : 'text-muted'}`} strokeWidth={1.8} />
                    <span className="flex-1">{e.label}</span>
                    <span
                      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[0.7rem] font-semibold tabular-nums ${
                        active ? 'bg-brand text-white' : 'bg-surface-2 text-muted'
                      }`}
                    >
                      {e.count}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
