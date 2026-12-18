# Wynn Dev

Portofolio berbahasa Indonesia untuk enam aplikasi web dan Android. Dibangun dengan React, TypeScript, Vite dan React Router.

[Produksi](https://wynn-dev-portfolio.vercel.app)

## Pengembangan

Gunakan Node.js 22.12+ atau 24. Jalankan `npm ci`, lalu `npm run dev`. Jalankan `npm run typecheck` dan `npm run build` sebelum merilis ke Vercel.

## Konten

- Data produk dan tautan demo ada di `src/data/projects.ts`.
- Urutan tampilan dan narasi studi kasus ada di `src/stories.ts`. Cocokkan setiap slug dengan data produk. Alamat detail mengikuti pola `/projects/:slug`.
- Tangkapan layar dan ikon berada di `public/images`. Flowly memakai ikon sampai tangkapan layar dan demo publik tersedia.
- Ilustrasi Semeru dibuat dengan bantuan AI untuk situs ini. GSAP dan ScrollTrigger menggerakkan lanskap dan teks. Lenis menangani roda mouse pada perangkat dengan penunjuk presisi. Gulir sentuh tetap mengikuti perilaku perangkat. React Router menggunakan View Transitions untuk menghubungkan gambar galeri dengan studi kasus. Pengaturan pengurangan gerakan sistem menonaktifkan animasi.
