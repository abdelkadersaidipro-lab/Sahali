import { ArrowRight, BarChart3, Bell, BotMessageSquare, ChevronRight, FileText, Siren, ExternalLink, Globe, LayoutGrid, Map, MapPin, Megaphone, SquareArrowOutUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useApp } from '../app/AppContext'
import { localServices } from '../data/localServices'
import { sectors } from '../data/sectors'
import { services, servicesBySector } from '../data/services'
import { pick } from '../data/types'
import { wilayas } from '../data/wilayas'
import { serviceCount, type StringKey } from '../i18n/strings'
import { Badge, Container, IconChip, SectionHeading, type ChipTone } from './ui'
import { WilayaSelect } from './WilayaSelect'
import { Link } from 'react-router'
import { routes, servicesPath } from '../app/navigation'

const card = 'rounded-2xl border border-line bg-surface'

export function StatsRow() {
  const { t } = useApp()
  const stats: { icon: LucideIcon; value: number; label: StringKey; sub: StringKey }[] = [
    { icon: LayoutGrid, value: sectors.length, label: 'stats.sectors', sub: 'stats.sectors.sub' },
    { icon: SquareArrowOutUpRight, value: services.length, label: 'stats.services', sub: 'stats.services.sub' },
    { icon: MapPin, value: wilayas.length, label: 'stats.wilayas', sub: 'stats.wilayas.sub' },
    { icon: Globe, value: 4, label: 'stats.langs', sub: 'stats.langs.sub' },
  ]
  return (
    <Container className="pt-8 sm:pt-10">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`${card} p-4 sm:p-5`}>
            <div className="flex items-center gap-2">
              <IconChip icon={s.icon} size="sm" />
              <span className="text-xs text-muted">{t(s.label)}</span>
            </div>
            <p className="mt-3 font-display text-3xl font-bold sm:text-4xl">{s.value}</p>
            <p className="mt-2 text-[0.7rem] font-medium text-brand">{t(s.sub)}</p>
          </div>
        ))}
      </div>
    </Container>
  )
}

export function SectorsGrid() {
  const { lang, t } = useApp()
  return (
    <section id="sectors" className="py-14 sm:py-16">
      <Container>
        <SectionHeading
          title={t('sectors.title', { n: String(sectors.length) })}
          subtitle={t('sectors.sub')}
          action={
            <Link
              to={servicesPath()}
              className={`${card} inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition hover:border-brand/40 hover:text-brand`}
            >
              {t('sectors.all')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {sectors.map((s) => (
            <Link
              key={s.id}
              to={servicesPath(s.id)}
              className={`${card} group p-4 text-start sm:p-5 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md`}
            >
              <IconChip icon={s.icon} />
              <h3 className="mt-4 text-[0.95rem] font-bold group-hover:text-brand">{pick(s.name, lang)}</h3>
              <p className="mt-2 text-xs text-muted">{serviceCount(lang, servicesBySector(s.id).length)}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function PopularServices() {
  const { lang, t } = useApp()
  const popular = services.filter((s) => s.popular && s.url)
  return (
    <section className="pb-14 sm:pb-16">
      <Container>
        <SectionHeading title={t('popular.title')} subtitle={t('popular.sub')} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((s) => {
            const sector = sectors.find((x) => x.id === s.sectorId)!
            return (
              <article key={s.id} className={`${card} flex flex-col p-5 shadow-sm`}>
                <div className="flex items-start justify-between">
                  <IconChip icon={sector.icon} size="sm" />
                  <Badge tone="national">{t('badge.national')}</Badge>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{pick(s.name, lang)}</h3>
                <p className="mt-1 text-xs text-muted">{pick(s.provider, lang)}</p>
                <a
                  href={s.url ?? undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t('link.official')}
                </a>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function LocalServices() {
  const { lang, t, notify } = useApp()
  return (
    <section id="local" className="bg-surface py-14 sm:py-16">
      <Container>
        <SectionHeading title={t('local.title')} subtitle={t('local.sub')} action={<WilayaSelect />} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {localServices.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => notify(t('wilaya.note'))}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface-2 px-4 py-4 text-start transition hover:border-gold/50"
            >
              <IconChip icon={s.icon} tone="gold" size="sm" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{pick(s.name, lang)}</span>
                <span className="block text-xs text-muted">{pick(s.desc, lang)}</span>
              </span>
              <Badge tone="local">{t('badge.local')}</Badge>
            </button>
          ))}
        </div>
        <p className="mt-6 flex items-start gap-3 rounded-xl bg-gold-soft px-4 py-3.5 text-xs text-ink">
          <Bell className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
          {t('local.note')}
        </p>
      </Container>
    </section>
  )
}

const tools: { to: string; icon: LucideIcon; tone: ChipTone; key: 'assistant' | 'map' | 'citizen' | 'stats' | 'emergency' | 'guide' }[] = [
  { to: routes.assistant, icon: BotMessageSquare, tone: 'brand', key: 'assistant' },
  { to: routes.map, icon: Map, tone: 'gold', key: 'map' },
  { to: routes.citizen, icon: Megaphone, tone: 'red', key: 'citizen' },
  { to: routes.emergency, icon: Siren, tone: 'red', key: 'emergency' },
  { to: '/guide', icon: FileText, tone: 'gold', key: 'guide' },
  { to: routes.stats, icon: BarChart3, tone: 'blue', key: 'stats' },
]

export function CitizenTools() {
  const { t } = useApp()
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <SectionHeading title={t('tools.title')} subtitle={t('tools.sub')} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <article key={tool.key} className={`${card} flex flex-col p-5`}>
              <IconChip icon={tool.icon} tone={tool.tone} />
              <h3 className="mt-4 font-display text-lg font-bold">{t(`tools.${tool.key}`)}</h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{t(`tools.${tool.key}.desc`)}</p>
              <Link
                to={tool.to}
                className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand hover:underline"
              >
                {t(`tools.${tool.key}.cta`)}
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
