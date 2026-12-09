# سهلي DZ 213 — Frontend

Homepage of the Sahli prototype, built from the Figma design. Frontend only: all data is mock data in `src/data/`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4, lucide-react icons, qrcode.react.

## Pages

Hash routing (works on any static host without rewrites):

- `#/` — home
- `#/services` — all services
- `#/services/:sectorId` — one sector (e.g. `#/services/higher`), with search and الكل / وطني / محلي filters
- `#/assistant` — smart assistant chat. Keyword matching only (`src/data/assistant.ts`), as in the brief; a real version needs an LLM and a services database
- `#/map` — interactive map: 58 wilayas coloured by activity, region filter, search, wilaya card (mock figures in `src/data/activity.ts`; outline and positions approximate)
- `#/citizen` — complaint / suggestion / rating form with validation, tracking numbers (`SH-16-26-4821`), request tracker and recent ratings. Submissions are stored in `localStorage` only
- `#/emergency` — emergency & green numbers (tap to call), 16-hospital directory with Google Maps links, incident/disaster report form that suggests the competent authority (saved in `localStorage` only)
- `#/guide` — procedures guide: birth certificate, residence certificate, 12S, with links to DZDS / the 12S platform
- `#/stats/data` — statistics & data wing: platform indicators, services per sector, activity by region, data saved on this device, ONS / Banque d'Algérie links
- `#/stats` — dashboard: KPIs, requests by sector, complaint status, most active wilayas, monthly complaints; week / month / year and refresh (mock figures in `src/data/dashboard.ts`); each chart has a table view
- `#/login` — phone sign-in, demo code `123456`; "new account" also asks for name and wilaya. Account kept in `localStorage`

## Structure

- `src/data/` — 22 sectors, 61 national services (official links), 58 wilayas, local service templates, emergency numbers & hospitals (`emergency.ts`), procedures (`guide.ts`)
- `src/i18n/strings.ts` — UI text in Arabic (RTL), French, English; Tamazight is a partial draft that falls back to French
- `src/app/` — app state (language, dark mode, selected wilaya, dialogs, toasts) and in-page navigation
- `src/pages/` — `HomePage`, `ServicesPage`, `AssistantPage`, `MapPage`, `CitizenPage`, `EmergencyPage`, `GuidePage`, `StatsPage` (+ `DataPage`), `LoginPage`
- `src/components/` — header, hero (search + wilaya card), home sections, footer, QR dialog, toast

## Notes

- Language, theme and selected wilaya persist in `localStorage`.
- All statistics, map activity and ratings are illustrative (brief §9).
- Links for tourism, transport, agriculture, culture, PROGRES and ONOU must be verified before a public demo (see `description.md`).
- New-sector links to double-check before a demo: SYM motorcycles has no verified official link yet (shown as "الرابط قيد التحقق"); the AAPI investor platform and بورصة الشراكة point to aapi.dz; army pre-registration and national service point to mdn.dz (registration is announced there).
