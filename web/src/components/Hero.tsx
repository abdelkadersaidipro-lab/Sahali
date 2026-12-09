import { ChevronDown, ChevronRight, ExternalLink, Search, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useApp } from '../app/AppContext'
import { heroLocalIds, localServices } from '../data/localServices'
import { sectors } from '../data/sectors'
import { searchServices } from '../data/services'
import { pick, type Localized } from '../data/types'
import { findWilaya, pad } from '../data/wilayas'
import { Container } from './ui'
import { WilayaSelect } from './WilayaSelect'

const popularSearches: Localized[] = [
  { ar: 'جواز السفر', fr: 'Passeport' },
  { ar: 'منحة البطالة', fr: 'Allocation chômage' },
  { ar: 'عدل', fr: 'AADL' },
  { ar: 'PROGRES', fr: 'PROGRES' },
  { ar: 'صحيفة السوابق', fr: 'Casier judiciaire' },
]

const taglines = [
  { text: 'Tous les services… entre vos mains', lang: 'fr' },
  { text: 'All services… at your fingertips', lang: 'en' },
  { text: 'Akk imeẓla… gar ifassen-ik', lang: 'kab' },
  { text: 'ⴰⴽⴽ ⵉⵎⴻⵥⵍⴰ… ⴳⴰⵔ ⵉⴼⴰⵙⵙⴻⵏ-ⵉⴽ', lang: 'kab-Tfng' },
]

function ServiceSearch() {
  const { lang, t } = useApp()
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState('')
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const results = useMemo(() => searchServices(query, sector || null), [query, sector])

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setOpen(true)
  }

  const runChip = (value: string) => {
    setQuery(value)
    setSector('')
    setOpen(true)
  }

  return (
    <div ref={rootRef} className="relative">
      <form
        onSubmit={submit}
        role="search"
        className="flex flex-col gap-2 rounded-2xl bg-surface p-2 shadow-lg sm:flex-row sm:items-center"
      >
        <label className="flex flex-1 items-center gap-2 px-3 py-2">
          <Search className="h-5 w-5 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpen(e.target.value.trim().length > 0)
            }}
            onFocus={() => query && setOpen(true)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1 sm:flex-none">
            <select
              value={sector}
              onChange={(e) => {
                setSector(e.target.value)
                if (query || e.target.value) setOpen(true)
              }}
              aria-label={t('search.allSectors')}
              className="h-11 w-full appearance-none rounded-xl bg-surface-2 pe-9 ps-4 text-sm font-semibold text-ink outline-none sm:w-44"
            >
              <option value="">{t('search.allSectors')}</option>
              {sectors.map((s) => (
                <option key={s.id} value={s.id}>
                  {pick(s.name, lang)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-brand px-7 text-sm font-bold text-white transition hover:bg-brand-hover sm:h-12"
          >
            {t('search.button')}
          </button>
        </div>
      </form>

      {open && (
        <div className="animate-fade absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-2xl">
          <p className="border-b border-line px-4 py-2.5 text-xs text-muted">
            {results.length} {t('search.results')}
          </p>
          {results.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-muted">{t('search.noResults')}</p>
          ) : (
            <ul className="max-h-80 divide-y divide-line overflow-y-auto">
              {results.map((s) => {
                const sec = sectors.find((x) => x.id === s.sectorId)!
                return (
                  <li key={s.id}>
                    <a
                      href={s.url ?? undefined}
                      target="_blank"
                      rel="noreferrer"
                      aria-disabled={!s.url}
                      className={`flex items-center gap-3 px-4 py-3 transition hover:bg-surface-2 ${s.url ? '' : 'cursor-default'}`}
                    >
                      <sec.icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{pick(s.name, lang)}</span>
                        <span className="block truncate text-xs text-muted">
                          {s.url ? pick(s.provider, lang) : t('link.pending')}
                        </span>
                      </span>
                      {s.url && <ExternalLink className="h-4 w-4 shrink-0 text-muted" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-white/70">{t('search.popular')}</span>
        {popularSearches.map((p) => {
          const label = pick(p, lang)
          return (
            <button
              key={p.fr}
              type="button"
              onClick={() => runChip(label)}
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-gold-soft dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function WilayaCard() {
  const { lang, t, wilaya, notify } = useApp()
  const w = findWilaya(wilaya)
  const items = heroLocalIds.map((id) => localServices.find((s) => s.id === id)!)

  return (
    <aside className="rounded-3xl bg-surface p-5 text-ink shadow-xl sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold">{t('wilaya.yours')}</h2>
        <WilayaSelect />
      </div>
      <p className="mb-4 text-xs text-muted">
        {t('wilaya.sub', { name: pick(w.name, lang), code: pad(w.code), region: t(`region.${w.region}` as const) })}
      </p>
      <ul className="space-y-3">
        {items.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => notify(t('wilaya.note'))}
              className="group flex w-full items-center gap-3 rounded-xl bg-surface-2 px-4 py-3.5 text-start transition hover:bg-brand-soft"
            >
              <s.icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{pick(s.name, lang)}</span>
                <span className="block text-xs text-muted">{pick(s.desc, lang)}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-brand rtl:rotate-180" />
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-[0.7rem] text-muted">{t('wilaya.note')}</p>
    </aside>
  )
}

export function Hero() {
  const { t } = useApp()
  return (
    <section className="pattern-stars relative bg-brand-deep text-white">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_minmax(0,25rem)] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            {t('hero.badge', { sectors: String(sectors.length) })}
          </span>
          <h1 className="mt-6 font-display text-4xl leading-[1.25] font-bold text-balance sm:text-5xl lg:text-[3.6rem]">
            {t('hero.title')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">{t('hero.subtitle')}</p>
          <div className="mt-7">
            <ServiceSearch />
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.7rem] text-white/55">
            {taglines.map((tag) => (
              <span key={tag.lang} lang={tag.lang} dir="ltr">
                {tag.text}
              </span>
            ))}
          </div>
        </div>
        <WilayaCard />
      </Container>
    </section>
  )
}
