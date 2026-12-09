import { QRCodeSVG } from 'qrcode.react'
import type { ReactNode } from 'react'
import { useApp } from '../app/AppContext'
import { sectors } from '../data/sectors'
import { pick, type Lang } from '../data/types'
import type { StringKey } from '../i18n/strings'
import { useNavigate } from 'react-router'
import { servicesPath, useNavTo, type NavTarget } from '../app/navigation'
import { Logo } from './Logo'
import { Container } from './ui'

export function SiteQr({ size }: { size: number }) {
  return (
    <QRCodeSVG
      value={window.location.href}
      size={size}
      level="H"
      fgColor="#111a15"
      imageSettings={{ src: '/favicon.svg', height: size * 0.18, width: size * 0.15, excavate: true }}
    />
  )
}

export function QrBanner() {
  const { t, setQrOpen } = useApp()
  return (
    <Container className="pb-14 sm:pb-16">
      <div className="pattern-stars flex flex-col items-center gap-8 rounded-3xl bg-brand px-6 py-8 text-white sm:px-10 md:flex-row md:justify-between">
        <div className="text-center md:text-start">
          <h2 className="font-display text-3xl font-bold">{t('qr.title')}</h2>
          <p className="mt-2 text-sm text-white/85">{t('qr.sub')}</p>
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="mt-6 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-[#1b1f1c] shadow-sm transition hover:brightness-110"
          >
            {t('qr.button')}
          </button>
        </div>
        <div className="shrink-0 rounded-2xl bg-white p-3 shadow-lg">
          <SiteQr size={120} />
        </div>
      </div>
    </Container>
  )
}

const footerLangs: { id: Lang; label: string }[] = [
  { id: 'ar', label: 'العربية' },
  { id: 'fr', label: 'Français' },
  { id: 'en', label: 'English' },
  { id: 'ber', label: 'ⵜⴰⵎⴰⵣⵉⵖⵜ' },
  { id: 'ber', label: 'Tamaziɣt' },
]

export function Footer() {
  const { lang, t, setLang, setQrOpen } = useApp()
  const navigate = useNavTo()
  const route = useNavigate()

  const platform: { key: StringKey; target: NavTarget }[] = [
    { key: 'nav.services', target: 'services' },
    { key: 'nav.assistant', target: 'assistant' },
    { key: 'nav.map', target: 'map' },
    { key: 'footer.emergency', target: 'emergency' },
    { key: 'footer.dashboard', target: 'stats' },
  ]
  const footerSectors = ['civil', 'higher', 'health', 'housing'].map((id) => sectors.find((s) => s.id === id)!)

  const link = 'text-sm text-white/70 transition hover:text-white'

  return (
    <footer className="bg-brand-deep text-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 font-semibold">{t('footer.tagline')}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">{t('footer.desc')}</p>
        </div>
        <FooterCol title={t('footer.platform')}>
          {platform.map((p) => (
            <button key={p.key} type="button" className={link} onClick={() => navigate(p.target)}>
              {t(p.key)}
            </button>
          ))}
        </FooterCol>
        <FooterCol title={t('footer.sectors')}>
          {footerSectors.map((s) => (
            <button key={s.id} type="button" className={link} onClick={() => route(servicesPath(s.id))}>
              {pick(s.name, lang)}
            </button>
          ))}
        </FooterCol>
        <FooterCol title={t('footer.contact')}>
          <button type="button" className={link} onClick={() => navigate('citizen')}>
            {t('footer.feedback')}
          </button>
          <button type="button" className={link} onClick={() => setQrOpen(true)}>
            {t('footer.qr')}
          </button>
          <button type="button" className={link} onClick={() => route('/guide')}>
            {t('footer.guide')}
          </button>
        </FooterCol>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p className="text-center sm:text-start">{t('footer.copy')}</p>
          <div className="flex items-center gap-1">
            {footerLangs.map((l, i) => (
              <span key={l.label} className="flex items-center gap-1">
                {i > 0 && <span aria-hidden>·</span>}
                <button
                  type="button"
                  onClick={() => setLang(l.id)}
                  className={`transition hover:text-white ${lang === l.id ? 'font-semibold text-white' : ''}`}
                >
                  {l.label}
                </button>
              </span>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 font-display text-lg font-bold">{title}</h3>
      <div className="flex flex-col items-start gap-2.5">{children}</div>
    </div>
  )
}
