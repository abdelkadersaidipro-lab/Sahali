import { CheckCircle2, ChevronDown, Copy, Star } from 'lucide-react'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { useApp } from '../app/AppContext'
import { Container, PageHeader } from '../components/ui'
import { sectors } from '../data/sectors'
import {
  DEMO_TRACKING_ID,
  demoTimeline,
  newTrackingId,
  recentRatings,
  saveRequest,
  trackRequest,
  type RecentRating,
  type RequestKind,
  type TrackStep,
} from '../data/requests'
import { pick } from '../data/types'
import { findWilaya, pad, wilayas } from '../data/wilayas'
import { formatDate, type StringKey } from '../i18n/strings'

const fieldCls =
  'h-14 w-full rounded-xl border border-line bg-surface-2 px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand/50'

export function CitizenPage() {
  const { t } = useApp()
  const [trackId, setTrackId] = useState(DEMO_TRACKING_ID)
  const [timeline, setTimeline] = useState<TrackStep[] | null>(demoTimeline)
  const [trackError, setTrackError] = useState(false)
  const [myRatings, setMyRatings] = useState<RecentRating[]>([])

  const runTrack = (id: string) => {
    setTrackId(id)
    const steps = id.trim().toUpperCase() === DEMO_TRACKING_ID ? demoTimeline : trackRequest(id)
    setTrackError(!steps)
    setTimeline(steps)
  }

  return (
    <Container className="pb-14">
      <PageHeader title={t('citizen.title')} subtitle={t('citizen.sub')} />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-6">
        <RequestForm
          onRated={(r) => setMyRatings((list) => [r, ...list])}
          onTrack={(id) => {
            runTrack(id)
            document.getElementById('tracker')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }}
        />
        <div className="space-y-5">
          <Tracker id={trackId} onIdChange={setTrackId} onTrack={runTrack} steps={timeline} error={trackError} />
          <RecentRatings extra={myRatings} />
        </div>
      </div>
    </Container>
  )
}

/* ------------------------------ Form ------------------------------ */

function RequestForm({ onRated, onTrack }: { onRated: (r: RecentRating) => void; onTrack: (id: string) => void }) {
  const { lang, t, wilaya: defaultWilaya, notify } = useApp()
  const [kind, setKind] = useState<RequestKind>('complaint')
  const [wilaya, setWilaya] = useState(defaultWilaya)
  const [sectorId, setSectorId] = useState('civil')
  const [service, setService] = useState('')
  const [rating, setRating] = useState(4)
  const [text, setText] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<'service' | 'text' | 'rating', StringKey>>>({})
  const [submitted, setSubmitted] = useState<string | null>(null)
  const ids = { wilaya: useId(), sector: useId(), service: useId(), text: useId() }

  const showRating = kind !== 'suggestion'

  const validate = () => {
    const e: typeof errors = {}
    if (kind !== 'suggestion' && !service.trim()) e.service = 'form.errService'
    if (kind !== 'rating' && text.trim().length < 10) e.text = 'form.errText'
    if (kind === 'rating' && rating < 1) e.rating = 'form.errRating'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    const id = newTrackingId(wilaya)
    saveRequest({
      id, kind, wilaya, sectorId, service: service.trim(),
      rating: showRating ? rating : null, text: text.trim(), anonymous,
      createdAt: new Date().toISOString(),
    })
    if (kind === 'rating') onRated({ service: { ar: service.trim(), fr: service.trim() }, wilaya, sectorId, rating })
    setSubmitted(id)
  }

  const reset = () => {
    setSubmitted(null)
    setService('')
    setText('')
    setAnonymous(false)
    setErrors({})
  }

  const tabs: { id: RequestKind; key: StringKey }[] = [
    { id: 'complaint', key: 'tab.complaint' },
    { id: 'suggestion', key: 'tab.suggestion' },
    { id: 'rating', key: 'tab.rating' },
  ]

  if (submitted)
    return (
      <section className="rounded-3xl border border-line bg-surface p-6 text-center sm:p-10" aria-live="polite">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" strokeWidth={1.6} />
        <h2 className="mt-4 font-display text-3xl font-bold">{t('success.title')}</h2>
        <p className="mt-2 text-sm text-muted">{t('success.body')}</p>
        <div className="mx-auto mt-5 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-dashed border-brand/40 bg-brand-soft px-5 py-4">
          <span className="font-mono text-xl font-bold tracking-wider text-brand" dir="ltr">{submitted}</span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(submitted).catch(() => {})
              notify(t('success.copied'))
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-2 text-xs font-semibold text-brand shadow-sm"
          >
            <Copy className="h-3.5 w-3.5" />
            {t('success.copy')}
          </button>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onTrack(submitted)}
            className="h-12 rounded-xl bg-brand px-6 text-sm font-bold text-white transition hover:bg-brand-hover"
          >
            {t('success.track')}
          </button>
          <button
            type="button"
            onClick={reset}
            className="h-12 rounded-xl border border-line px-6 text-sm font-semibold transition hover:border-brand/40 hover:text-brand"
          >
            {t('success.new')}
          </button>
        </div>
      </section>
    )

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-4 sm:p-8">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-surface-2 p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={kind === tab.id}
            onClick={() => {
              setKind(tab.id)
              setErrors({})
            }}
            className={`h-12 rounded-xl font-display text-base font-bold transition ${
              kind === tab.id ? 'bg-surface text-brand shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            {t(tab.key)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={t('form.wilaya')} htmlFor={ids.wilaya}>
          <Select id={ids.wilaya} value={String(wilaya)} onChange={(v) => setWilaya(Number(v))}>
            {wilayas.map((w) => (
              <option key={w.code} value={w.code}>
                {pad(w.code)} — {pick(w.name, lang)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t('form.sector')} htmlFor={ids.sector}>
          <Select id={ids.sector} value={sectorId} onChange={setSectorId}>
            {sectors.map((s) => (
              <option key={s.id} value={s.id}>
                {pick(s.name, lang)}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label={t('form.service')} htmlFor={ids.service} error={errors.service && t(errors.service)}>
          <input
            id={ids.service}
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder={t('form.servicePh')}
            aria-invalid={!!errors.service}
            className={fieldCls}
          />
        </Field>
      </div>

      {showRating && (
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-semibold">
            {t('form.rating')}
            {rating > 0 && (
              <span className="font-normal text-muted">
                {' '}— {rating} / 5 · {t(`rating.${rating}` as StringKey)}
              </span>
            )}
          </legend>
          <div role="radiogroup" aria-label={t('form.rating')} className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${t('rating.star', { n: String(n) })} — ${t(`rating.${n}` as StringKey)}`}
                onClick={() => setRating(n)}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition sm:h-14 sm:w-14 ${
                  n <= rating ? 'border-gold/40 bg-gold-soft' : 'border-line bg-surface hover:border-gold/40'
                }`}
              >
                <Star className={`h-5 w-5 ${n <= rating ? 'fill-gold text-gold' : 'fill-line text-line'}`} />
              </button>
            ))}
          </div>
          {errors.rating && <p className="mt-1.5 text-xs text-dz-red">{t(errors.rating)}</p>}
        </fieldset>
      )}

      <div className="mt-5">
        <Field label={t(`form.text.${kind}` as StringKey)} htmlFor={ids.text} error={errors.text && t(errors.text)}>
          <textarea
            id={ids.text}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t('form.textPh')}
            rows={6}
            aria-invalid={!!errors.text}
            className={`${fieldCls} h-auto resize-y py-4 leading-relaxed`}
          />
        </Field>
      </div>

      <label className="mt-5 flex w-fit cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={anonymous}
          onChange={(e) => setAnonymous(e.target.checked)}
          className="h-5 w-5 rounded border-line accent-[var(--brand)]"
        />
        {t('form.anonymous')}
      </label>

      <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">{t('form.note')}</p>
        <button
          type="submit"
          className="h-14 rounded-xl bg-brand px-10 font-display text-lg font-bold text-white transition hover:bg-brand-hover"
        >
          {t(`form.submit.${kind}` as StringKey)}
        </button>
      </div>
    </form>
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

function Select({ id, value, onChange, children }: { id: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <div className="relative">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldCls} appearance-none pe-10`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  )
}

/* ------------------------------ Tracker ------------------------------ */

const stepKey: Record<TrackStep['key'], StringKey> = {
  received: 'track.received',
  forwarded: 'track.forwarded',
  processing: 'track.processing',
  done: 'track.done',
}

function Tracker({
  id,
  onIdChange,
  onTrack,
  steps,
  error,
}: {
  id: string
  onIdChange: (v: string) => void
  onTrack: (v: string) => void
  steps: TrackStep[] | null
  error: boolean
}) {
  const { lang, t } = useApp()
  return (
    <section id="tracker" className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="mb-4 font-display text-xl font-bold">{t('track.title')}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onTrack(id)
        }}
        className="flex gap-2"
      >
        <input
          value={id}
          onChange={(e) => onIdChange(e.target.value)}
          aria-label={t('track.title')}
          dir="ltr"
          className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-surface-2 px-4 text-sm font-medium tracking-wide text-ink outline-none focus:border-brand/50"
        />
        <button type="submit" className="h-12 shrink-0 rounded-xl bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-hover">
          {t('track.button')}
        </button>
      </form>

      {error && <p className="mt-3 text-xs text-dz-red">{t('track.invalid')}</p>}

      {steps && (
        <ol className="mt-5" aria-live="polite">
          {steps.map((s, i) => {
            const last = i === steps.length - 1
            const current = s.state === 'current'
            return (
              <li key={s.key} className="relative flex gap-3 pb-5 last:pb-0">
                {!last && <span className="absolute start-[0.6rem] top-5 bottom-0 w-0.5 bg-brand" aria-hidden />}
                <span
                  className={`relative z-10 mt-1 h-5 w-5 shrink-0 rounded-full border-[3px] ${
                    current ? 'border-chart-gold bg-surface' : 'border-brand bg-brand'
                  }`}
                  aria-hidden
                />
                <div>
                  <p className={`font-bold ${current ? 'text-gold-ink' : ''}`}>{t(stepKey[s.key])}</p>
                  <p className="text-xs text-muted">
                    {s.date ? formatDate(lang, s.date) : s.etaDays ? t('track.eta', { days: String(s.etaDays) }) : ''}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

/* ------------------------------ Recent ratings ------------------------------ */

function RecentRatings({ extra }: { extra: RecentRating[] }) {
  const { lang, t } = useApp()
  const list = [...extra, ...recentRatings].slice(0, 5)
  return (
    <section className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="mb-4 font-display text-xl font-bold">{t('recent.title')}</h2>
      <ul className="space-y-3">
        {list.map((r, i) => {
          const sector = sectors.find((s) => s.id === r.sectorId)!
          return (
            <li key={i} className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2 px-4 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-bold">{pick(r.service, lang)}</p>
                <p className="truncate text-xs text-muted">
                  {pick(findWilaya(r.wilaya).name, lang)} · {pick(sector.name, lang)}
                </p>
              </div>
              <span className="shrink-0 text-sm tracking-tight text-gold" aria-label={t('rating.star', { n: String(r.rating) })}>
                {'★'.repeat(r.rating)}
                <span className="text-muted/50">{'☆'.repeat(5 - r.rating)}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">{t('recent.note')}</p>
    </section>
  )
}
