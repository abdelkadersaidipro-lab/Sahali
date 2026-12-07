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
- `#/stats` — dashboard: KPIs, requests by sector, complaint status, most active wilayas, monthly complaints; week / month / year and refresh (mock figures in `src/data/dashboard.ts`); each chart has a table view
- `#/login` — phone sign-in, demo code `123456`; "new account" also asks for name and wilaya. Account kept in `localStorage`

## Structure

- `src/data/` — 16 sectors, 39 national services (official links), 58 wilayas, local service templates
- `src/i18n/strings.ts` — UI text in Arabic (RTL), French, English; Tamazight is a partial draft that falls back to French
- `src/app/` — app state (language, dark mode, selected wilaya, dialogs, toasts) and in-page navigation
- `src/pages/` — `HomePage`, `ServicesPage`, `AssistantPage`, `MapPage`, `CitizenPage`, `StatsPage`, `LoginPage`
- `src/components/` — header, hero (search + wilaya card), home sections, footer, QR dialog, toast

## Notes

- Language, theme and selected wilaya persist in `localStorage`.
- Only the FAQ link still shows a "coming soon" toast.
- All statistics, map activity and ratings are illustrative (brief §9).
- Links for tourism, transport, agriculture, culture, PROGRES and ONOU must be verified before a public demo (see `description.md`).
