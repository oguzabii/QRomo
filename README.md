# Tischly MVP

Tablet-first restaurant kiosk app built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, and Zustand.

## Routes
- `/table/[tableId]` tablet dashboard
- `/admin` admin panel scaffold

## Features (current MVP phase)
- Core layout with tablet-first dashboard
- Language selector (de, en, tr, fr, it, es) using Zustand persistence
- Home tiles for menu, service, payment, offers, games, recommendation
- Base route scaffolding for requested tablet and admin views
- Cart store, mock data, Supabase schema

## Setup
```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` and add your Supabase project values.

## Next steps
- Implement full menu/detail/cart UX
- Implement payment/tips flow
- Implement service action submission and admin CRUD/analytics
