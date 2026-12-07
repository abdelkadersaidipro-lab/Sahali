import { ChevronDown } from 'lucide-react'
import { useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useApp } from '../app/AppContext'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { Logo } from '../components/Logo'
import { pick } from '../data/types'
import { pad, wilayas } from '../data/wilayas'

/** Brief §4: phone sign-in with a demo verification code. */
const DEMO_CODE = '123456'
const PHONE_RE = /^[567]\d{8}$/

type Mode = 'login' | 'signup'

/** "555123456" → "555 12 34 56" */
const formatPhone = (digits: string) =>
  [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean).join(' ')

export function LoginPage() {
  const { lang, setLang, t, wilaya: currentWilaya, setWilaya: setAppWilaya, setUser, notify } = useApp()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'

  const [mode, setMode] = useState<Mode>('login')
  const [step, setStep] = useState<'phone' | 'code'>('phone')
  const [name, setName] = useState('')
  const [wilaya, setWilaya] = useState(currentWilaya)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState<string[]>(Array(6).fill(''))
  const [error, setError] = useState<string | null>(null)
  const codeRefs = useRef<(HTMLInputElement | null)[]>([])

  const sendCode = (e: FormEvent) => {
    e.preventDefault()
    if (mode === 'signup' && !name.trim()) return setError(t('login.errName'))
    if (!PHONE_RE.test(phone)) return setError(t('login.errPhone'))
    setError(null)
    setStep('code')
    setTimeout(() => codeRefs.current[0]?.focus(), 50)
  }

  const verify = (e?: FormEvent, digits = code) => {
    e?.preventDefault()
    if (digits.join('') !== DEMO_CODE) {
      setError(t('login.errCode'))
      return
    }
    const displayName = name.trim() || t('account.user')
    setUser({ name: displayName, phone: `+213 ${formatPhone(phone)}`, wilaya })
    if (mode === 'signup') setAppWilaya(wilaya)
    notify(t('login.welcome', { name: displayName }))
    navigate(from, { replace: true })
  }

  const setDigit = (i: number, value: string) => {
    const d = value.replace(/\D/g, '').slice(-1)
    const next = [...code]
    next[i] = d
    setCode(next)
    setError(null)
    if (d && i < 5) codeRefs.current[i + 1]?.focus()
    if (d && i === 5 && next.every(Boolean)) verify(undefined, next)
  }

  const onCodeKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) codeRefs.current[i - 1]?.focus()
  }

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('')
    if (!digits.length) return
    e.preventDefault()
    const next = Array.from({ length: 6 }, (_, i) => digits[i] ?? '')
    setCode(next)
    codeRefs.current[Math.min(digits.length, 5)]?.focus()
    if (next.every(Boolean)) verify(undefined, next)
  }

  const switchMode = (m: Mode) => {
    setMode(m)
    setStep('phone')
    setError(null)
    setCode(Array(6).fill(''))
  }

  const inputCls = 'h-14 w-full rounded-2xl border border-line bg-surface-2 px-4 text-base text-ink outline-none transition placeholder:text-muted focus:border-brand/50'

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="pattern-stars rounded-b-[2.5rem] bg-brand-deep px-5 pt-8 pb-24 text-white sm:pt-12">
        <div className="mx-auto max-w-md">
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="سهلي DZ 213">
              <Logo light />
            </Link>
            <Link to="/" className="text-sm text-white/85 transition hover:text-white">
              {t('login.browse')}
            </Link>
          </div>
          <h1 className="mt-10 font-display text-4xl font-bold sm:text-5xl">{t('login.title')}</h1>
          <p className="mt-3 text-white/80">{t('login.subtitle')}</p>
        </div>
      </header>

      <main className="-mt-16 px-5">
        <div className="mx-auto max-w-md rounded-3xl border border-line bg-surface p-5 shadow-xl sm:p-7">
          <div role="tablist" className="grid grid-cols-2 gap-1 rounded-2xl bg-surface-2 p-1.5">
            {(['login', 'signup'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`h-12 rounded-xl text-base transition ${mode === m ? 'bg-surface font-bold text-brand shadow-sm' : 'text-muted hover:text-ink'}`}
              >
                {t(m === 'login' ? 'login.haveAccount' : 'login.newAccount')}
              </button>
            ))}
          </div>

          {step === 'phone' ? (
            <form onSubmit={sendCode} noValidate className="mt-6 space-y-5">
              {mode === 'signup' && (
                <>
                  <label className="block">
                    <span className="mb-2 block font-semibold">{t('login.name')}</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('login.namePh')} autoComplete="name" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-semibold">{t('login.wilaya')}</span>
                    <span className="relative block">
                      <select value={wilaya} onChange={(e) => setWilaya(Number(e.target.value))} className={`${inputCls} appearance-none pe-10`}>
                        {wilayas.map((w) => (
                          <option key={w.code} value={w.code}>
                            {pad(w.code)} — {pick(w.name, lang)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    </span>
                  </label>
                </>
              )}
              <label className="block">
                <span className="mb-2 block font-semibold">{t('login.phone')}</span>
                <span dir="ltr" className="flex h-14 overflow-hidden rounded-2xl border border-line bg-surface-2 focus-within:border-brand/50">
                  <span className="flex items-center border-e border-line px-4 font-semibold text-muted">+213</span>
                  <input
                    value={formatPhone(phone)}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, '').replace(/^0/, '').slice(0, 9))
                      setError(null)
                    }}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="5X XX XX XX"
                    aria-invalid={!!error}
                    className="min-w-0 flex-1 bg-transparent px-4 text-lg tracking-wide text-ink outline-none placeholder:text-muted"
                  />
                </span>
              </label>
              {error && <p className="text-sm text-dz-red">{error}</p>}
              <button type="submit" className="h-14 w-full rounded-2xl bg-brand font-display text-lg font-bold text-white transition hover:bg-brand-hover">
                {t('login.sendCode')}
              </button>
            </form>
          ) : (
            <form onSubmit={verify} className="mt-6 space-y-5">
              <p className="text-sm text-muted">
                {t('login.codeSent', { phone: '' })}
                <bdi dir="ltr" className="font-semibold text-ink">+213 {formatPhone(phone)}</bdi>
              </p>
              <fieldset>
                <legend className="mb-2 font-semibold">{t('login.code')}</legend>
                <div dir="ltr" className="flex justify-between gap-2">
                  {code.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        codeRefs.current[i] = el
                      }}
                      value={d}
                      onChange={(e) => setDigit(i, e.target.value)}
                      onKeyDown={(e) => onCodeKey(i, e)}
                      onPaste={onPaste}
                      inputMode="numeric"
                      autoComplete={i === 0 ? 'one-time-code' : 'off'}
                      maxLength={1}
                      aria-label={`${t('login.code')} ${i + 1}`}
                      className="h-14 w-full min-w-0 rounded-xl border border-line bg-surface-2 text-center text-xl font-bold text-ink outline-none focus:border-brand"
                    />
                  ))}
                </div>
              </fieldset>
              <p className="rounded-xl bg-gold-soft px-4 py-2.5 text-center text-sm font-semibold text-gold-ink">{t('login.demoCode')}</p>
              {error && <p className="text-sm text-dz-red">{error}</p>}
              <button type="submit" className="h-14 w-full rounded-2xl bg-brand font-display text-lg font-bold text-white transition hover:bg-brand-hover">
                {t('login.verify')}
              </button>
              <div className="flex justify-between text-sm">
                <button type="button" onClick={() => setStep('phone')} className="text-muted hover:text-brand">
                  {t('login.changePhone')}
                </button>
                <button type="button" onClick={() => notify(t('login.resent'))} className="font-semibold text-brand hover:underline">
                  {t('login.resend')}
                </button>
              </div>
            </form>
          )}
        </div>
        <div className="mt-6 flex justify-center">
          <LanguageSwitch value={lang} onChange={setLang} label={t('nav.language')} />
        </div>
      </main>

      <footer className="mx-auto mt-auto max-w-md px-6 pt-10 pb-8 text-center text-sm leading-relaxed text-muted">{t('login.footer')}</footer>
    </div>
  )
}
