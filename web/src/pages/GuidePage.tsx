import { BotMessageSquare, ChevronLeft, ExternalLink, FileText, Info, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router'
import { useApp } from '../app/AppContext'
import { Container, PageHeader } from '../components/ui'
import { procedures } from '../data/guide'
import { services } from '../data/services'
import { pick } from '../data/types'

const hostOf = (url: string) => new URL(url).host.replace(/^www\./, '')

export function GuidePage() {
  const { lang, t } = useApp()

  return (
    <Container className="pb-14">
      <PageHeader title={t('guide.title')} subtitle={t('guide.sub')} />

      <p className="mb-6 flex items-start gap-3 rounded-2xl bg-gold-soft px-5 py-4 text-sm text-gold-ink">
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
        {t('guide.warning')}
      </p>

      {/* Quick jump on wide screens */}
      <nav aria-label={t('guide.title')} className="mb-6 flex flex-wrap gap-2">
        {procedures.map((p) => (
          <a
            key={p.id}
            href={`#proc-${p.id}`}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(`proc-${p.id}`)?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm transition hover:border-brand/40 hover:text-brand"
          >
            {pick(p.title, lang)}
          </a>
        ))}
      </nav>

      <div className="space-y-5">
        {procedures.map((p) => (
          <article key={p.id} id={`proc-${p.id}`} className="scroll-mt-24 rounded-3xl border border-line bg-surface p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <FileText className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">{pick(p.title, lang)}</h2>
                <p className="mt-2 leading-relaxed text-muted">{pick(p.summary, lang)}</p>
              </div>
            </div>

            <h3 className="mt-6 mb-3 text-sm font-semibold text-muted">{t('guide.options')}</h3>
            <ol className="grid gap-3 md:grid-cols-2">
              {p.options.map((o, i) => {
                const service = o.serviceId ? services.find((s) => s.id === o.serviceId) : undefined
                return (
                  <li key={i} className="flex flex-col rounded-2xl bg-surface-2 p-4 sm:p-5">
                    <p className="flex items-center gap-2 font-bold">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">{i + 1}</span>
                      {pick(o.title, lang)}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed">{pick(o.text, lang)}</p>
                    {service?.url && (
                      <a
                        href={service.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t('guide.open')}
                        <bdi className="font-normal opacity-80">{hostOf(service.url)}</bdi>
                      </a>
                    )}
                  </li>
                )
              })}
            </ol>

            {p.notes?.map((n, i) => (
              <p key={i} className="mt-4 flex items-start gap-2 text-sm text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {pick(n, lang)}
              </p>
            ))}
          </article>
        ))}
      </div>

      <Link
        to="/assistant"
        className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-5 py-4 text-sm font-semibold transition hover:border-brand/40 hover:text-brand"
      >
        <BotMessageSquare className="h-5 w-5 text-brand" />
        {t('guide.ask')}
        <ChevronLeft className="h-4 w-4 ltr:rotate-180" />
      </Link>
    </Container>
  )
}
