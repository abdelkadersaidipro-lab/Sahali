import { useLocation, useNavigate } from 'react-router'
import type { StringKey } from '../i18n/strings'

export type NavTarget = 'home' | 'services' | 'assistant' | 'map' | 'citizen' | 'emergency' | 'stats'

export const navItems: { id: NavTarget; key: StringKey }[] = [
  { id: 'home', key: 'nav.home' },
  { id: 'services', key: 'nav.services' },
  { id: 'assistant', key: 'nav.assistant' },
  { id: 'map', key: 'nav.map' },
  { id: 'citizen', key: 'nav.citizen' },
  { id: 'emergency', key: 'nav.emergency' },
  { id: 'stats', key: 'nav.stats' },
]

export const servicesPath = (sectorId?: string) => (sectorId ? `/services/${sectorId}` : '/services')

export const routes: Record<NavTarget, string> = {
  home: '/',
  services: servicesPath(),
  assistant: '/assistant',
  map: '/map',
  citizen: '/citizen',
  emergency: '/emergency',
  stats: '/stats',
}

/** Which top-nav item the current route belongs to. */
export function useActiveNav(): NavTarget {
  const { pathname } = useLocation()
  const match = navItems.find((n) => n.id !== 'home' && pathname.startsWith(routes[n.id]))
  return match?.id ?? 'home'
}

/** Navigates to a top-level page and scrolls to the top. */
export function useNavTo() {
  const navigate = useNavigate()
  return (target: NavTarget) => {
    navigate(routes[target])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
