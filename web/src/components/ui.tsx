import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-3xl font-bold text-ink sm:text-[2.1rem]">{title}</h2>
        <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

const chipTones = {
  brand: 'bg-brand-soft text-brand',
  gold: 'bg-gold-soft text-gold-ink',
  red: 'bg-dz-red-soft text-dz-red',
  blue: 'bg-dz-blue-soft text-dz-blue',
  muted: 'bg-surface-2 text-brand',
} as const

export type ChipTone = keyof typeof chipTones

export function IconChip({ icon: Icon, tone = 'brand', size = 'md' }: { icon: LucideIcon; tone?: ChipTone; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-11 w-11 rounded-xl'
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${box} ${chipTones[tone]}`}>
      <Icon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={1.8} />
    </span>
  )
}

export function Badge({ children, tone }: { children: ReactNode; tone: 'national' | 'local' }) {
  const cls = tone === 'national' ? 'bg-brand-soft text-brand' : 'bg-gold-soft text-gold-ink'
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${cls}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

/** Page title block used by map, citizen space and dashboard. */
export function PageHeader({ title, subtitle, action }: { title: string; subtitle: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pt-8 pb-6 sm:pt-12 sm:pb-8">
      <div className="min-w-0">
        <h1 className="font-display text-4xl leading-tight font-bold sm:text-5xl">{title}</h1>
        <div className="mt-2 text-sm text-muted sm:text-base">{subtitle}</div>
      </div>
      {action}
    </div>
  )
}

/** Segmented pill group (region filter, dashboard period). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  variant = 'pills',
}: {
  options: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
  variant?: 'pills' | 'track'
}) {
  if (variant === 'track')
    return (
      <div role="group" aria-label={label} className="inline-flex rounded-xl border border-line bg-surface p-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-lg px-3.5 py-2 text-sm transition ${value === o.id ? 'bg-brand font-semibold text-white' : 'text-muted hover:text-ink'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    )
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`h-11 rounded-full px-5 text-sm transition ${
            value === o.id ? 'bg-brand font-semibold text-white' : 'border border-line bg-surface text-ink hover:border-brand/40'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
