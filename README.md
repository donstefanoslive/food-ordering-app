# Marketplace / Director pentru artiști și servicii muzicale

Acesta este un MVP funcțional pentru un marketplace de anunțuri de artiști pentru evenimente:
- categorii: **Trupe live**, **Artist vocal**, **Instrumentist**, **DJ/Servicii**
- obiect central: **Artist listing** cu status, owner, promo, media, contacte, contorizări
- rute publice + dashboard user + superadmin routes
- API layer orientat pe backend la `/api` (same-origin fallback)

## Stack
- React 19
- React Router v7
- Vite
- TypeScript

## Structură (fără `src/`, direct în root)
- `components/` pagini + UI
- `services/` HTTP + API endpoints
- `utils/` slug routing + filtre listinguri
- `hooks/` autentificare și sesiune locală

## Comenzi
```bash
npm install
npm run dev
npm run build
npm run typecheck
```

## Note arhitecturale
- `services/http.ts` respectă logica:
  - `VITE_API_BASE_URL` dacă este setat
  - altfel fallback la `${window.location.origin}/api`
- `App.tsx` include rutele publice, protected și superadmin.
- `vite.config.ts` poate înlocui paginile superadmin cu stuburi în build public.
