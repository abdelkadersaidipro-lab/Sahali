import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { useApp } from '../app/AppContext'
import { SiteQr } from './Footer'

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const { t } = useApp()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="animate-fade fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface text-ink shadow-2xl sm:max-w-md sm:rounded-3xl`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-bold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('dialog.close')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 transition hover:bg-brand-soft"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}

function QrDialog() {
  const { t, qrOpen, setQrOpen } = useApp()
  if (!qrOpen) return null
  return (
    <Modal title={t('qr.title')} onClose={() => setQrOpen(false)}>
      <div className="flex flex-col items-center gap-4 px-6 py-8">
        <div className="rounded-2xl bg-white p-4 shadow-md">
          <SiteQr size={260} />
        </div>
        <p className="text-sm text-muted">{t('qr.dialog')}</p>
        <p className="max-w-full truncate text-xs text-muted" dir="ltr">
          {window.location.href}
        </p>
      </div>
    </Modal>
  )
}

function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div
      role="status"
      className="animate-toast fixed bottom-6 left-1/2 z-[60] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-ink px-5 py-3 text-center text-sm text-bg shadow-xl"
    >
      {toast}
    </div>
  )
}

export function Overlays() {
  return (
    <>
      <QrDialog />
      <Toast />
    </>
  )
}
