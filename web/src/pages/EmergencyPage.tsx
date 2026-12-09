import { AlertTriangle, Car, CheckCircle2, ChevronDown, CloudLightning, Flame, MapPin, Phone, Search, Siren } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useId, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { useApp } from '../app/AppContext'
import { Container, PageHeader } from '../components/ui'
import {
  authorityNumber,
  emergencyNumbers,
  hospitals,
  incidentAuthorities,
  mapsUrl,
  newIncidentId,
  saveIncident,
  type EmergencyNumber,
  type IncidentType,
} from '../data/emergency'
import { pick } from '../data/types'
import { findWilaya, pad, wilayas } from '../data/wilayas'
import type { StringKey } from '../i18n/strings'

const toneCls: Record<EmergencyNumber['tone'], { chip: string; number: string; button: string }> = {
  red: { chip: 'bg-dz-red-soft text-dz-red', number: 'text-dz-red', button: 'bg-dz-red hover:brightness-110' },
  blue: { chip: 'bg-dz-blue-soft text-dz-blue', number: 'text-dz-blue', button: 'bg-dz-blue hover:brightness-110' },
  green: { chip: 'bg-brand-soft text-brand', number: 'text-brand', button: 'bg-brand hover:bg-brand-hover' },
  gold: { chip: 'bg-gold-soft text-gold-ink', number: 'text-gold-ink', button: 'bg-gold-ink hover:brightness-110' },
}

export function EmergencyPage() {
  const { t } = useApp()
  return (
    <Container className="pb-14">
      <PageHeader title={t('emergency.title')} subtitle={t('emergency.sub')} />

      <p role="alert" className="mb-6 flex items-start gap-3 rounded-2xl bg-dz-red-soft px-5 py-4 text-sm font-semibold text-dz-red">
        <Siren className="mt-0.5 h-5 w-5 shrink-0" />
        {t('emergency.alert')}
      </p>

      <section aria-labelledby="numbers-title">
        <h2 id="numbers-title" className="mb-4 font-display text-2xl font-bold">
          {t('emergency.numbers')}
        </h2>
        <ul className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {emergencyNumbers.map((n) => (
            <NumberCard key={n.id} item={n} />
          ))}
        </ul>
      </section>

      <div className="mt-10 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-6">
        <IncidentForm />
        <HospitalDirectory />
      </div>
    </Container>
  )
}

function NumberCard({ item }: { item: EmergencyNumber }) {
  const { lang, t } = useApp()
  const tone = toneCls[item.tone]
  return (
    <li className="flex flex-col rounded-3xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-bold">{pick(item.name, lang)}</h3>
          <p className="mt-1 text-xs text-muted">{pick(item.desc, lang)}</p>
        </div>
        <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone.chip}`}>
          <Phone className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className={`font-display text-4xl font-bold tabular-nums sm:text-5xl ${tone.number}`}>
          <bdi>{item.number}</bdi>
        </p>
        <a
          href={`tel:${item.number}`}
          aria-label={t('emergency.callN', { n: item.number })}
          className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white transition ${tone.button}`}
        >
          <Phone className="h-4 w-4" />
          {t('emergency.call')}
        </a>
      </div>
    </li>
  )
}

/* ------------------------------ Hospitals ------------------------------ */

function HospitalDirectory() {
  const { lang, t } = useApp()
  const [query, setQuery] = useState('')
  const [wilaya, setWilaya] = useState(0)
  const wilayaOptions = useMemo(() => [...new Set(hospitals.map((h) => h.wilaya))].sort((a, b) => a - b), [])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return hospitals.filter((h) => {
      if (wilaya && h.wilaya !== wilaya) return false
      if (!q) return true
      const w = findWilaya(h.wilaya)
      return [h.name.ar, h.name.fr, w.name.ar, w.name.fr, h.query].join(' ').toLowerCase().includes(q)
    })
  }, [query, wilaya])

  return (
    <section className="rounded-3xl border border-line bg-surface p-5 sm:p-6" aria-labelledby="hospitals-title">
      <h2 id="hospitals-title" className="font-display text-xl font-bold sm:text-2xl">
        {t('hospitals.title')}
      </h2>
      <p className="mt-1 text-sm text-muted">{t('hospitals.sub', { n: String(hospitals.length) })}</p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-line bg-surface-2 px-3">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('hospitals.search')}
            aria-label={t('hospitals.search')}
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        </label>
        <div className="relative">
          <select
            value={wilaya}
            onChange={(e) => setWilaya(Number(e.target.value))}
            aria-label={t('report.wilaya')}
            className="h-11 w-full appearance-none rounded-xl border border-line bg-surface-2 ps-3 pe-9 text-sm text-ink outline-none"
          >
            <option value={0}>{t('hospitals.allWilayas')}</option>
            {wilayaOptions.map((code) => (
              <option key={code} value={code}>
                {pad(code)} — {pick(findWilaya(code).name, lang)}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <ul className="mt-4 max-h-[34rem] space-y-2 overflow-y-auto pe-1">
        {list.length === 0 && <li className="py-6 text-center text-sm text-muted">{t('hospitals.empty')}</li>}
        {list.map((h) => (
          <li key={h.id} className="flex items-center gap-3 rounded-2xl bg-surface-2 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{pick(h.name, lang)}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
                {pick(findWilaya(h.wilaya).name, lang)}
                {h.tag && <span className="rounded-full bg-dz-red-soft px-2 py-0.5 text-[0.65rem] font-semibold text-dz-red">{pick(h.tag, lang)}</span>}
              </p>
            </div>
            <a
              href={mapsUrl(h.query)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-brand transition hover:border-brand/40"
            >
              <MapPin className="h-3.5 w-3.5" />
              {t('hospitals.map')}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------ Incident report ------------------------------ */

const incidentTypes: { id: IncidentType; icon: LucideIcon }[] = [
  { id: 'traffic', icon: Car },
  { id: 'fire', icon: Flame },
  { id: 'natural', icon: CloudLightning },
  { id: 'other', icon: AlertTriangle },
]

const fieldCls =
  'h-12 w-full rounded-xl border border-line bg-surface-2 px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand/50'

function IncidentForm() {
  const { lang, t, wilaya: defaultWilaya } = useApp()
  const [type, setType] = useState<IncidentType>('traffic')
  const [wilaya, setWilaya] = useState(defaultWilaya)
  const [commune, setCommune] = useState('')
  const [place, setPlace] = useState('')
  const [description, setDescription] = useState('')
  const [injuries, setInjuries] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<'commune' | 'place' | 'description', StringKey>>>({})
  const [saved, setSaved] = useState<string | null>(null)
  const ids = { wilaya: useId(), commune: useId(), place: useId(), desc: useId() }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (!commune.trim()) errs.commune = 'report.errCommune'
    if (!place.trim()) errs.place = 'report.errPlace'
    if (description.trim().length < 15) errs.description = 'report.errDesc'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const id = newIncidentId(wilaya)
    saveIncident({
      id, type, wilaya, commune: commune.trim(), place: place.trim(),
      description: description.trim(), injuries, createdAt: new Date().toISOString(),
    })
    setSaved(id)
  }

  const reset = () => {
    setSaved(null)
    setCommune('')
    setPlace('')
    setDescription('')
    setInjuries(false)
    setErrors({})
  }

  return (
    <section className="rounded-3xl border border-line bg-surface p-5 sm:p-7" aria-labelledby="report-title">
      <h2 id="report-title" className="font-display text-xl font-bold sm:text-2xl">
        {t('report.title')}
      </h2>
      <p className="mt-1 text-sm text-muted">{t('report.sub')}</p>

      {saved ? (
        <div className="mt-6 rounded-2xl bg-brand-soft p-6 text-center" aria-live="polite">
          <CheckCircle2 className="mx-auto h-12 w-12 text-brand" strokeWidth={1.6} />
          <p className="mt-3 font-display text-2xl font-bold">{t('report.saved')}</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink">{t('report.savedBody', { id: saved })}</p>
          <Authorities type={type} />
          <button
            type="button"
            onClick={reset}
            className="mt-5 h-11 rounded-xl border border-line bg-surface px-6 text-sm font-semibold transition hover:border-brand/40 hover:text-brand"
          >
            {t('report.new')}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">{t('report.type')}</legend>
            <div role="radiogroup" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {incidentTypes.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={type === id}
                  onClick={() => setType(id)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center text-sm transition ${
                    type === id ? 'border-dz-red bg-dz-red-soft font-bold text-dz-red' : 'border-line bg-surface hover:border-dz-red/40'
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                  {t(`incident.${id}` as StringKey)}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('report.wilaya')} htmlFor={ids.wilaya}>
              <div className="relative">
                <select id={ids.wilaya} value={wilaya} onChange={(e) => setWilaya(Number(e.target.value))} className={`${fieldCls} appearance-none pe-10`}>
                  {wilayas.map((w) => (
                    <option key={w.code} value={w.code}>
                      {pad(w.code)} — {pick(w.name, lang)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              </div>
            </Field>
            <Field label={t('report.commune')} htmlFor={ids.commune} error={errors.commune && t(errors.commune)}>
              <input id={ids.commune} value={commune} onChange={(e) => setCommune(e.target.value)} placeholder={t('report.communePh')} aria-invalid={!!errors.commune} className={fieldCls} />
            </Field>
          </div>

          <Field label={t('report.place')} htmlFor={ids.place} error={errors.place && t(errors.place)}>
            <input id={ids.place} value={place} onChange={(e) => setPlace(e.target.value)} placeholder={t('report.placePh')} aria-invalid={!!errors.place} className={fieldCls} />
          </Field>

          <Field label={t('report.desc')} htmlFor={ids.desc} error={errors.description && t(errors.description)}>
            <textarea
              id={ids.desc}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('report.descPh')}
              rows={4}
              aria-invalid={!!errors.description}
              className={`${fieldCls} h-auto resize-y py-3 leading-relaxed`}
            />
          </Field>

          <label className="flex w-fit cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" checked={injuries} onChange={(e) => setInjuries(e.target.checked)} className="h-5 w-5 accent-[var(--red)]" />
            {t('report.injuries')}
          </label>

          <Authorities type={type} />

          <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-muted">{t('report.future')}</p>
            <button type="submit" className="h-12 shrink-0 rounded-xl bg-dz-red px-8 font-display text-lg font-bold text-white transition hover:brightness-110">
              {t('report.submit')}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

/** Suggested bodies for the selected incident type, with a call button where a number exists. */
function Authorities({ type }: { type: IncidentType }) {
  const { t } = useApp()
  return (
    <div className="mt-5 rounded-2xl border border-line bg-surface p-4 text-start">
      <p className="mb-3 text-sm font-semibold">{t('report.authorities')}</p>
      <ul className="flex flex-wrap gap-2">
        {incidentAuthorities[type].map((a) => {
          const number = authorityNumber[a]
          const label = t(`authority.${a}` as StringKey)
          return (
            <li key={a}>
              {number ? (
                <a
                  href={`tel:${number}`}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-sm transition hover:bg-dz-red-soft hover:text-dz-red"
                >
                  {label}
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Phone className="h-3.5 w-3.5" />
                    <bdi>{number}</bdi>
                  </span>
                </a>
              ) : (
                <span className="inline-flex rounded-full bg-surface-2 px-3 py-1.5 text-sm">{label}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-dz-red">{error}</p>}
    </div>
  )
}
