import { Bell, ChevronLeft, Mic, RotateCw, Send, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useApp } from '../app/AppContext'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { NationalCard } from '../components/ServiceCards'
import { Container } from '../components/ui'
import { answer, answerFollowUp, GREETING, type BotAnswer } from '../data/assistant'
import { services } from '../data/services'
import { pick, type Lang } from '../data/types'
import { findWilaya } from '../data/wilayas'

type Message =
  | { id: number; from: 'user'; text: string }
  | { id: number; from: 'bot'; answer: BotAnswer }

const greeting = (): Message => ({
  id: 0,
  from: 'bot',
  answer: { topic: null, reply: GREETING, serviceIds: [], followUps: [] },
})

const suggestions: Record<'ar' | 'fr', string[]> = {
  ar: [
    'كيف أستخرج جواز سفر؟',
    'كيف أصرّح بضرائبي إلكترونياً؟',
    'أين أسجّل في منحة البطالة؟',
    'كيف أستخرج صحيفة السوابق؟',
    'كيف أتابع ملف عدل؟',
    'Comment s’inscrire sur PROGRES ?',
  ],
  fr: [
    'Comment obtenir un passeport ?',
    'Comment faire ma déclaration fiscale en ligne ?',
    'Où m’inscrire à l’allocation chômage ?',
    'Comment obtenir le casier judiciaire ?',
    'Comment suivre mon dossier AADL ?',
    'كيف أسجّل في PROGRES؟',
  ],
}

const REPLY_DELAY = 700

export function AssistantPage() {
  const { lang, t, notify } = useApp()
  const [chatLang, setChatLang] = useState<Lang>(lang)
  const [messages, setMessages] = useState<Message[]>(() => [greeting()])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const nextId = useRef(1)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const lastTopic = () => {
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i]
      if (m.from === 'bot') return m.answer.topic
    }
    return null
  }

  const send = (text: string, followUpIntent?: string) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return
    const reply = followUpIntent ? answerFollowUp(followUpIntent) : answer(trimmed, lastTopic())
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: trimmed }])
    setDraft('')
    setTyping(true)
    timerRef.current = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: 'bot', answer: reply }])
      setTyping(false)
    }, REPLY_DELAY)
  }

  const reset = () => {
    window.clearTimeout(timerRef.current)
    setTyping(false)
    setMessages([greeting()])
    setDraft('')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    send(draft)
  }

  const suggestionList = suggestions[chatLang === 'ar' ? 'ar' : 'fr']

  return (
    <Container className="grid gap-5 py-4 sm:py-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-6">
      {/* Chat panel */}
      <section className="flex h-[calc(100dvh-6rem)] min-h-[30rem] flex-col overflow-hidden rounded-3xl border border-line bg-surface sm:h-[calc(100dvh-8rem)] lg:min-h-[36rem]">
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold">{t('nav.assistant')}</h1>
              <p className="flex items-center gap-1.5 truncate text-xs text-brand">
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />
                {t('assistant.status')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            aria-label={t('assistant.reset')}
            title={t('assistant.reset')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 transition hover:bg-brand-soft hover:text-brand"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto bg-bg px-4 py-6 sm:px-6" aria-live="polite">
          <p className="text-center text-xs text-muted">{t('assistant.today')}</p>

          {messages.map((m) =>
            m.from === 'user' ? (
              <div key={m.id} className="flex justify-end">
                <p dir="auto" className="max-w-[85%] rounded-2xl rounded-ee-md bg-brand px-4 py-3 text-sm leading-relaxed text-white sm:max-w-[70%]">
                  {m.text}
                </p>
              </div>
            ) : (
              <BotMessage key={m.id} answer={m.answer} chatLang={chatLang} onFollowUp={send} disabled={typing} />
            ),
          )}

          {messages.length === 1 && !typing && (
            <div className="flex flex-wrap gap-2 ps-11 lg:hidden">
              {suggestionList.map((q) => (
                <button
                  key={q}
                  type="button"
                  dir="auto"
                  onClick={() => send(q)}
                  className="rounded-full border border-line bg-surface px-3.5 py-2 text-xs transition hover:border-brand/40"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {typing && (
            <div className="flex items-end gap-2" aria-label={t('assistant.typing')}>
              <BotAvatar />
              <span className="inline-flex gap-1 rounded-full bg-surface-2 px-4 py-3">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="h-2 w-2 animate-bounce rounded-full bg-muted"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
            </div>
          )}
        </div>

        <form onSubmit={submit} className="flex items-center gap-2 border-t border-line px-4 py-4 sm:gap-3 sm:px-6">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t('assistant.placeholder')}
            aria-label={t('assistant.placeholder')}
            dir="auto"
            className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none placeholder:text-muted focus:border-brand/50"
          />
          <button
            type="button"
            onClick={() => notify(t('assistant.micSoon'))}
            aria-label={t('assistant.mic')}
            title={t('assistant.mic')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 transition hover:bg-brand-soft hover:text-brand"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label={t('assistant.send')}
            title={t('assistant.send')}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white transition hover:bg-brand-hover disabled:opacity-50"
          >
            <Send className="h-5 w-5 rtl:-scale-x-100" />
          </button>
        </form>
      </section>

      {/* Side panel */}
      <aside className="space-y-4">
        <div className="hidden rounded-3xl border border-line bg-surface p-5 lg:block">
          <h2 className="mb-3 font-display text-lg font-bold">{t('assistant.suggested')}</h2>
          <ul className="space-y-2.5">
            {suggestionList.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => send(q)}
                  disabled={typing}
                  className="flex w-full items-center justify-between gap-2 rounded-xl bg-surface-2 px-4 py-3 text-start text-sm transition hover:bg-brand-soft hover:text-brand disabled:opacity-60"
                >
                  <span dir="auto">{q}</span>
                  <ChevronLeft className="h-4 w-4 shrink-0 text-muted ltr:rotate-180" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="mb-3 font-display text-lg font-bold">{t('assistant.chatLang')}</h2>
          <LanguageSwitch value={chatLang} onChange={setChatLang} label={t('assistant.chatLang')} />
          <p className="mt-3 text-xs text-muted">{t('assistant.chatLangNote')}</p>
        </div>

        <p className="flex items-start gap-3 rounded-2xl bg-gold-soft p-5 text-sm leading-relaxed text-ink">
          <Bell className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" />
          {t('assistant.note')}
        </p>
      </aside>
    </Container>
  )
}

function BotAvatar() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
      <Sparkles className="h-4 w-4" />
    </span>
  )
}

function BotMessage({
  answer: a,
  chatLang,
  onFollowUp,
  disabled,
}: {
  answer: BotAnswer
  chatLang: Lang
  onFollowUp: (text: string, intent: string) => void
  disabled: boolean
}) {
  const { wilaya } = useApp()
  const text = pick(a.reply, chatLang).replace('{wilaya}', pick(findWilaya(wilaya).name, chatLang))
  const cards = a.serviceIds.map((id) => services.find((s) => s.id === id)!).filter(Boolean)

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <BotAvatar />
        <p dir="auto" className="max-w-[85%] rounded-2xl rounded-es-md bg-surface-2 px-4 py-3 text-sm leading-relaxed sm:max-w-[70%]">
          {text}
        </p>
      </div>
      {cards.length > 0 && (
        <div className="grid max-w-2xl gap-3 ps-11 sm:grid-cols-2">
          {cards.map((s) => (
            <NationalCard key={s.id} service={s} lang={chatLang} />
          ))}
        </div>
      )}
      {a.followUps.length > 0 && (
        <div className="flex flex-wrap gap-2 ps-11">
          {a.followUps.map((f) => {
            const label = pick(f.label, chatLang)
            return (
              <button
                key={f.intent}
                type="button"
                disabled={disabled}
                onClick={() => onFollowUp(label, f.intent)}
                className="rounded-full border border-line bg-surface px-4 py-2 text-sm transition hover:border-brand/40 hover:text-brand disabled:opacity-60"
              >
                {label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
