interface LogoMarkProps {
  className?: string
  /** Pin colour; the inner circle stays white. */
  tone?: 'brand' | 'light'
}

/** Arch-shaped location pin with a red crescent and a green eight-pointed star (brief §6). */
export function LogoMark({ className = 'h-9 w-auto', tone = 'brand' }: LogoMarkProps) {
  const pin = tone === 'brand' ? 'var(--brand)' : '#ffffff'
  const star = tone === 'brand' ? 'var(--brand)' : 'var(--brand-deep)'
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden="true">
      <path d="M20 2C10.6 2 3 9.6 3 19c0 12.2 17 27 17 27s17-14.8 17-27C37 9.6 29.4 2 20 2Z" fill={pin} />
      <circle cx="20" cy="20" r="9.5" fill="#fff" />
      <path d="M17.6 5.4a3.1 3.1 0 1 0 4.8 0 2.5 2.5 0 1 1-4.8 0Z" fill="#d21034" />
      <g fill={star} transform="translate(20 20)">
        <rect x="-3.6" y="-3.6" width="7.2" height="7.2" />
        <rect x="-3.6" y="-3.6" width="7.2" height="7.2" transform="rotate(45)" />
      </g>
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2" dir="rtl">
      <LogoMark tone={light ? 'light' : 'brand'} className="h-10 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.7rem] font-bold ${light ? 'text-white' : 'text-brand'}`}>سهلي</span>
        <span className="mt-0.5 self-end text-[0.65rem] font-bold tracking-wide" dir="ltr">
          <span className="text-dz-red">DZ</span> <span className="text-gold">213</span>
        </span>
      </span>
    </span>
  )
}
