# DataCore — AI Data Intelligence Platform

Dashboard demo (frontend-only) yang sebelumnya satu file HTML, sekarang jadi proyek **Vite + React + TypeScript + Tailwind CSS**.

## Struktur

```
src/
  types.ts                  # Tipe data bersama
  data/mock.ts              # Semua data demo (ter-seed, deterministik)
  components/
    ui/primitives.tsx       # Button, Card, Badge, Input, Checkbox, Tabs, StatusDot
    ui/overlays.tsx         # Dropdown, Pagination, Toast
    layout/Sidebar.tsx      # Navigasi samping (desktop + mobile drawer)
    layout/TopBar.tsx       # Header
    layout/CommandPalette.tsx  # Pencarian ⌘K
  pages/                    # Satu file per halaman
  App.tsx                   # Shell + state navigasi (bukan URL routing)
```

Navigasi sengaja pakai **state internal** (bukan react-router) supaya aman di-deploy ke static hosting mana pun, termasuk GitHub Pages project sites, tanpa konfigurasi rewrite.

## Development

```bash
npm install
npm run dev
```

## Build & deploy ke GitHub Pages

```bash
npm run build
```

Folder `dist/` adalah hasil build. Deploy lewat GitHub Actions (contoh `.github/workflows/deploy.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

Lalu aktifkan **Settings → Pages → Source: GitHub Actions** di repo.

## Catatan

- Semua data masih mock di `src/data/mock.ts` — ganti dengan panggilan API/Supabase nanti.
- Bundle utama ~720 kB (termasuk recharts). Kalau mau lebih ringan, code-split halaman AI Analysis/Reports dengan `React.lazy`.
- Belum ada auth. Tahap berikutnya: Supabase Auth + RLS, lihat rencana di percakapan.
