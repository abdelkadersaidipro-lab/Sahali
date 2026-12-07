import { Check, ChevronDown, MapPin, Search } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useApp } from '../app/AppContext'
import { pick } from '../data/types'
import { findWilaya, pad, wilayas } from '../data/wilayas'

/** Pill button "📍 ولايتي: 16 — الجزائر" opening a searchable list of the 58 wilayas. */
export function WilayaSelect({ align = 'end' }: { align?: 'start' | 'end' }) {
  const { lang, t, wilaya, setWilaya } = useApp()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const current = findWilaya(wilaya)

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return wilayas
    return wilayas.filter(
      (w) => w.name.ar.includes(q) || w.name.fr.toLowerCase().includes(q) || pad(w.code).includes(q),
    )
  }, [query])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm shadow-sm transition hover:border-brand/40"
      >
        <MapPin className="h-4 w-4 text-dz-red" strokeWidth={2} />
        <span className="text-muted">{t('wilaya.mine')}</span>
        <span className="font-bold text-ink">
          {pad(current.code)} — {pick(current.name, lang)}
        </span>
        <ChevronDown className={`h-4 w-4 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className={`animate-fade absolute top-full z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-line bg-surface shadow-xl ${align === 'end' ? 'end-0' : 'start-0'}`}
        >
          <label className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <Search className="h-4 w-4 text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('wilaya.search')}
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            />
          </label>
          <ul id={listId} role="listbox" className="max-h-72 overflow-y-auto py-1">
            {filtered.map((w) => {
              const selected = w.code === wilaya
              return (
                <li key={w.code} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      setWilaya(w.code)
                      setOpen(false)
                      setQuery('')
                    }}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-start text-sm transition hover:bg-surface-2 ${selected ? 'font-semibold text-brand' : 'text-ink'}`}
                  >
                    <span className="w-6 text-xs tabular-nums text-muted">{pad(w.code)}</span>
                    <span className="flex-1">{pick(w.name, lang)}</span>
                    {selected && <Check className="h-4 w-4" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
