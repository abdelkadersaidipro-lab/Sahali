import { Clock, ExternalLink } from 'lucide-react'
import { useApp } from '../app/AppContext'
import { findSector } from '../data/sectors'
import { pick, type Lang, type LocalService, type Service } from '../data/types'
import { findWilaya } from '../data/wilayas'
import { Badge, IconChip } from './ui'

const cardCls = 'flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:shadow-md'

/** National service card with official link. `lang` overrides the UI language (used by the assistant). */
export function NationalCard({ service, lang: langOverride }: { service: Service; lang?: Lang }) {
  const app = useApp()
  const lang = langOverride ?? app.lang
  const icon = service.icon ?? findSector(service.sectorId)!.icon
  return (
    <article className={cardCls}>
      <div className="flex items-start justify-between gap-3">
        <IconChip icon={icon} />
        <Badge tone="national">{app.t('badge.national')}</Badge>
      </div>
      <h3 className="mt-4 font-display text-xl font-bold">{pick(service.short ?? service.name, lang)}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{pick(service.desc ?? service.provider, lang)}</p>
      <div className="mt-4 border-t border-line pt-4">
        {service.url ? (
          <a
            href={service.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
            {app.t('link.official')}
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
            <Clock className="h-4 w-4" />
            {app.t('link.pending')}
          </span>
        )}
      </div>
    </article>
  )
}

/** Local (per-wilaya) template card; no specific link yet. */
export function LocalCard({ service }: { service: LocalService }) {
  const { lang, t, wilaya, notify } = useApp()
  return (
    <article className={cardCls}>
      <div className="flex items-start justify-between gap-3">
        <IconChip icon={service.icon} tone="gold" />
        <Badge tone="local">{t('badge.local')}</Badge>
      </div>
      <h3 className="mt-4 font-display text-xl font-bold">{pick(service.name, lang)}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{pick(service.desc, lang)}</p>
      <div className="mt-4 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => notify(t('wilaya.note'))}
          className="text-start text-sm font-semibold text-gold-ink hover:underline"
        >
          {t('services.localFoot', { name: pick(findWilaya(wilaya).name, lang) })}
        </button>
      </div>
    </article>
  )
}
