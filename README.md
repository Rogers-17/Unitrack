# UniTrack — University Grade Tracker PWA

A mobile-first Progressive Web App built with **Next.js 14**, **React Query**, and **TypeScript** for tracking university grades, GPA, and graduation progress.

## ✨ Features

- 📊 **Dashboard** — CGPA arc meter, semester GPA bar chart, grade distribution, best/lowest course highlights
- 📚 **Courses** — Add, edit, delete courses with semester filtering
- 🗓 **Semesters** — Per-semester breakdown with GPA and course list
- 💾 **Persistent storage** — All data saved to `localStorage`, survives refreshes
- 📲 **Installable PWA** — Add to home screen on iOS & Android, works fully offline
- ⚡ **React Query** — Mutation-based data layer with cache invalidation

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

The PWA service worker is only active in production (`npm run build && npm start`).

## 🏗 Project Structure

```
unitrack/
├── app/
│   ├── layout.tsx          # Root layout, fonts, PWA meta tags
│   ├── page.tsx            # Main app shell, tab routing
│   └── providers.tsx       # React Query provider
├── components/
│   ├── Dashboard.tsx       # Dashboard tab
│   ├── Courses.tsx         # Courses tab
│   ├── Semesters.tsx       # Semesters tab
│   └── ui/
│       ├── BottomNav.tsx   # Bottom navigation bar
│       ├── Card.tsx        # Reusable card component
│       ├── CourseModal.tsx # Slide-up add/edit modal
│       ├── GradeBadge.tsx  # Grade display badge
│       └── StatusBar.tsx   # Fake mobile status bar
├── hooks/
│   ├── useCourses.ts       # React Query hooks (CRUD)
│   ├── useModal.ts         # Modal open/close state
│   └── useStats.ts         # Memoized GPA stats
├── lib/
│   ├── calculations.ts     # GPA & stats logic
│   ├── constants.ts        # Grade colors, seed data
│   ├── storage.ts          # localStorage layer
│   └── types.ts            # TypeScript types
└── public/
    ├── manifest.json       # PWA manifest
    ├── icon-192.png
    └── icon-512.png
```

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| TanStack React Query v5 | Data fetching & mutations |
| next-pwa | Service worker & PWA support |
| DM Sans + Space Mono | Typography |
| localStorage | Client-side persistence |

## 📲 Installing as PWA

**Android (Chrome):** Open the app → tap ⋮ menu → "Add to Home Screen"  
**iOS (Safari):** Open the app → tap Share → "Add to Home Screen"

## 🎓 Grading Scale

| Grade | Points |
|-------|--------|
| A | 4.0 |
| B | 3.0 |
| C | 2.0 |
| D | 1.0 |
| F | 0.0 |
