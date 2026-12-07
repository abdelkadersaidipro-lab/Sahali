import type { Lang } from '../data/types'

const languages: { id: Lang; label: string; title: string }[] = [
  { id: 'ar', label: 'ع', title: 'العربية' },
  { id: 'fr', label: 'FR', title: 'Français' },
  { id: 'en', label: 'EN', title: 'English' },
  { id: 'ber', label: 'ⵣ', title: 'Tamaziɣt' },
]

/** Segmented "ع · FR · EN · ⵣ" switch. */
export function LanguageSwitch({ value, onChange, label }: { value: Lang; onChange: (lang: Lang) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1">
      {languages.map((l) => (
        <button
          key={l.id}
          type="button"
          title={l.title}
          aria-pressed={value === l.id}
          onClick={() => onChange(l.id)}
          className={`h-7 min-w-7 rounded-full px-2 text-xs font-semibold transition ${
            value === l.id ? 'bg-brand text-white shadow-sm' : 'text-muted hover:text-ink'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
