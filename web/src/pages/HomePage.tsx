import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { QrBanner } from '../components/Footer'
import { Hero } from '../components/Hero'
import { CitizenTools, LocalServices, PopularServices, SectorsGrid, StatsRow } from '../components/Sections'

export function HomePage() {
  const { state } = useLocation()
  const section = (state as { section?: string } | null)?.section

  // Deep link from the map's "خدمات الولاية" button.
  useEffect(() => {
    if (section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }))
  }, [section])

  return (
    <>
      <Hero />
      <StatsRow />
      <SectorsGrid />
      <PopularServices />
      <LocalServices />
      <CitizenTools />
      <QrBanner />
    </>
  )
}
