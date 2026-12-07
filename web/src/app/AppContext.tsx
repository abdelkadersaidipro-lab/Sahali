import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../data/types'
import { DEFAULT_WILAYA } from '../data/wilayas'
import { translate, type StringKey } from '../i18n/strings'

/** Prototype account, kept in the browser only (brief §9). */
export interface User {
  name: string
  phone: string
  wilaya: number
}

interface AppState {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: StringKey, vars?: Record<string, string>) => string
  dark: boolean
  toggleDark: () => void
  wilaya: number
  setWilaya: (code: number) => void
  toast: string | null
  notify: (message: string) => void
  qrOpen: boolean
  setQrOpen: (open: boolean) => void
  user: User | null
  setUser: (user: User | null) => void
}

const AppContext = createContext<AppState | null>(null)

function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored === null ? initial : (JSON.parse(stored) as T)
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be blocked (private mode, sandboxed iframe): keep in-memory state only.
    }
  }, [key, value])
  return [value, setValue] as const
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = usePersisted<Lang>('sahli.lang', 'ar')
  const [dark, setDark] = usePersisted<boolean>('sahli.dark', false)
  const [wilaya, setWilaya] = usePersisted<number>('sahli.wilaya', DEFAULT_WILAYA)
  const [toast, setToast] = useState<string | null>(null)
  const [qrOpen, setQrOpen] = useState(false)
  const [user, setUser] = usePersisted<User | null>('sahli.user', null)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang === 'ber' ? 'kab' : lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(id)
  }, [toast])

  const t = useCallback((key: StringKey, vars?: Record<string, string>) => translate(lang, key, vars), [lang])

  const value = useMemo<AppState>(
    () => ({
      lang, setLang, t,
      dark, toggleDark: () => setDark((d) => !d),
      wilaya, setWilaya,
      toast, notify: setToast,
      qrOpen, setQrOpen,
      user, setUser,
    }),
    [lang, setLang, t, dark, setDark, wilaya, setWilaya, toast, qrOpen, user, setUser],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
