import { useEffect } from 'react'
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import { AppProvider } from './app/AppContext'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Overlays } from './components/Overlays'
import { AssistantPage } from './pages/AssistantPage'
import { CitizenPage } from './pages/CitizenPage'
import { EmergencyPage } from './pages/EmergencyPage'
import { GuidePage } from './pages/GuidePage'
import { LoginPage } from './pages/LoginPage'
import { MapPage } from './pages/MapPage'
import { DataPage, StatsPage } from './pages/StatsPage'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'

function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {/* The assistant is a full-height app screen without footer, as designed. */}
      {pathname !== '/assistant' && <Footer />}
      <Overlays />
    </div>
  )
}

/** Hash routing keeps deep links working on any static host, with no server rewrites. */
export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          {/* Sign-in is a standalone screen without the site header and footer. */}
          <Route path="login" element={<LoginPage />} />
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:sectorId" element={<ServicesPage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="map" element={<MapPage />} />
            <Route path="citizen" element={<CitizenPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="stats/data" element={<DataPage />} />
            <Route path="emergency" element={<EmergencyPage />} />
            <Route path="guide" element={<GuidePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}
