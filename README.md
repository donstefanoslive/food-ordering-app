# SC22 COMMAND CENTER

**STEFANOS CARTEL MANAGEMENT SYSTEM** este o aplicație web privată premium pentru administrarea membrilor, taskurilor săptămânale, stash-ului, regulamentului și activității administrative.

## Stack
- Next.js 14 App Router, TypeScript, Tailwind CSS
- Firebase Authentication + Firestore
- Firebase Security Rules (`firestore.rules`)
- Lucide React, Framer Motion, react-hot-toast

## Instalare
```bash
npm install
cp .env.example .env.local
npm run dev
```

Deschide `http://localhost:3000`. Pagina de login este la `/login`, iar dashboard-ul la `/dashboard`.

## Firebase
1. Creează un proiect Firebase.
2. Activează Authentication cu Email/Password.
3. Creează utilizatorul Supreme Admin.
4. Copiază config-ul web în `.env.local`.
5. Publică regulile stricte din `firestore.rules`.

## Structură Firestore
Colecții: `users`, `members`, `weeklyTasks`, `taskProgress`, `stashItems`, `rules`, `activityLogs`, `settings`.

## Date demo / seed
```bash
npm run seed > seed-demo.json
```
Seed-ul include 15 membri, 2 taskuri, stash demo, regulament demo și activity log demo. Poate fi importat sau adaptat pentru Firebase Admin SDK.

## Deploy
Aplicația este pregătită pentru Vercel. Configurează variabilele `NEXT_PUBLIC_FIREBASE_*` în Vercel și publică `firestore.rules` în Firebase.
