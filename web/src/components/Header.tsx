import { LogOut, Menu, Moon, QrCode, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useApp } from '../app/AppContext'
import { navItems, useActiveNav, useNavTo, type NavTarget } from '../app/navigation'
import { LanguageSwitch as Switch } from './LanguageSwitch'
import { Logo } from './Logo'
import { Container } from './ui'
import { findWilaya } from '../data/wilayas'
import { pick } from '../data/types'

/** "تسجيل الدخول" button, or the signed-in user's menu. */
function AccountButton() {
  const { lang, t, user, setUser, notify } = useApp()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!user)
    return (
      <Link
        to="/login"
        state={{ from: pathname }}
        className="inline-flex rounded-lg bg-brand px-4 py-2 font-display text-sm font-bold text-white shadow-sm transition hover:bg-brand-hover"
      >
        {t('nav.login')}
      </Link>
    )

  return (
    <div ref={ref} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('account.menu')}
        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 ps-1 pe-3 text-sm font-semibold transition hover:border-brand/40"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
          {user.name.trim().charAt(0)}
        </span>
        <span className="max-w-28 truncate">{user.name}</span>
      </button>
      {open && (
        <div className="animate-fade absolute end-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-line bg-surface shadow-xl">
          <div className="border-b border-line px-4 py-3">
            <p className="font-bold">{user.name}</p>
            <p className="text-xs text-muted"><bdi dir="ltr">{user.phone}</bdi></p>
            <p className="mt-1 text-xs text-muted">{t('wilaya.mine')} {pick(findWilaya(user.wilaya).name, lang)}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setUser(null)
              setOpen(false)
              notify(t('account.loggedOut'))
            }}
            className="flex w-full items-center gap-2 px-4 py-3 text-start text-sm text-dz-red transition hover:bg-surface-2"
          >
            <LogOut className="h-4 w-4 rtl:-scale-x-100" />
            {t('account.logout')}
          </button>
        </div>
      )}
    </div>
  )
}

function LanguageSwitch() {
  const { lang, setLang, t } = useApp()
  return <Switch value={lang} onChange={setLang} label={t('nav.language')} />
}

const iconBtn =
  'inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-ink transition hover:bg-brand-soft hover:text-brand'

export function Header() {
  const { t, dark, toggleDark, setQrOpen } = useApp()
  const navTo = useNavTo()
  const active = useActiveNav()
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (id: NavTarget) => {
    setMenuOpen(false)
    navTo(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <button type="button" onClick={() => go('home')} aria-label="سهلي DZ 213">
          <Logo />
        </button>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`relative py-2 text-sm transition ${
                active === item.id ? 'font-bold text-brand' : 'text-muted hover:text-ink'
              }`}
            >
              {t(item.key)}
              {active === item.id && (
                <span className="absolute inset-x-1/4 -bottom-0.5 h-0.5 rounded-full bg-brand" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitch />
          </div>
          <button type="button" className={iconBtn} onClick={toggleDark} aria-label={t('nav.theme')} title={t('nav.theme')}>
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button type="button" className={iconBtn} onClick={() => setQrOpen(true)} aria-label={t('nav.qr')} title={t('nav.qr')}>
            <QrCode className="h-4 w-4" />
          </button>
          <div className="hidden sm:block">
            <AccountButton />
          </div>
          <button
            type="button"
            className={`${iconBtn} lg:hidden`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={t('nav.menu')}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div className="animate-fade border-t border-line bg-surface lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`rounded-lg px-3 py-2.5 text-start text-sm transition hover:bg-surface-2 ${
                  active === item.id ? 'bg-brand-soft font-bold text-brand' : 'text-ink'
                }`}
              >
                {t(item.key)}
              </button>
            ))}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
              <div className="md:hidden">
                <LanguageSwitch />
              </div>
              <div className="sm:hidden" onClick={() => setMenuOpen(false)}>
                <AccountButton />
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
