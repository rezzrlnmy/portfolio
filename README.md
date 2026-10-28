# Portfolio — Reja Irawan Alam Syah (rezz)

Portfolio pribadi: developer JavaScript, Python, Go, C/C++, PAWN; game Godot; founder DarkSecretNetwork dan studio game RakyatId.

Dibangun dengan Next.js 16 + Tailwind CSS 4. Situs statis, tanpa backend, tanpa admin panel, tanpa API.

## Jalankan lokal

```bash
pnpm install
pnpm dev
```

Buka http://localhost:3000.

## Build

```bash
pnpm build
```

## Ubah isi

- Project: `src/data/projects.json` — tambah/ubah project di sini. `featured: true` masuk grid utama, `false` masuk arsip. Link yang dipakai: `links.github` (repo publik) atau `links.demo` (live result / APK / channel).
- Profil, keahlian, pengalaman: `src/data/portfolioData.ts`.
- Tema terang/gelap: tersimpan di `localStorage` (`rezz_theme`), default mengikuti preferensi sistem.

## Deploy

Deploy seperti project Next.js biasa (mis. Vercel). Tidak butuh environment variable apa pun.
