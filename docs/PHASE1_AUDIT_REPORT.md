# PHASE 1A — REPOSITORY AUDIT REPORT

## 1. Ringkasan Eksekutif
Repository `HAMIN1EGOV` (`LacakDesa v2.0`) saat ini merupakan prototipe MVP berbasis **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4** yang telah di-deploy di Vercel (`https://hamin1.vercel.app/`). Seluruh 19 layar (13 Mobile Warga + 6 Desktop Petugas) berfungsi dengan baik secara visual dan interaktif, namun **seluruh persistensi, autentikasi, dan otorisasi masih berjalan di sisi klien (`localStorage`)**.

## 2. Hasil Audit per Domain

### A. Frontend
- **Framework:** Next.js `16.5.0` (App Router), React `19.3.1`, TypeScript `^5`.
- **Styling:** Tailwind CSS `4.3.3` dengan `@tailwindcss/postcss` (`postcss.config.mjs`) dan Design Tokens pada `src/app/globals.css`.
- **Routing:** 11 route aktif (`/`, `/ajukan`, `/ajukan/[slug]`, `/lacak`, `/bantuan`, `/profil`, `/admin`, `/admin/login`, `/admin/pengajuan/[nomor]`, `/admin/log`, `/_not-found`).
- **State Management:** React Context (`src/lib/store.tsx`) dengan sinkronisasi `localStorage`.
- **Temuan:** Frontend sudah matang secara UI/UX dan responsif, namun belum terhubung ke backend API (`/api/v1`) maupun session server-side.

### B. Backend
- **Existing API:** Belum ada route handler `/api/*` atau backend terpisah.
- **Business Logic:** Berada di `src/lib/store.tsx` dan `src/lib/validation.ts`.
- **Authentication & Authorization:** Login admin menggunakan kredensial demo hardcoded (`andi.petugas` / `lacakdesa2025`) di `src/data/seed.ts`. Belum ada RBAC, session server-side, atau isolasi wilayah.

### C. Database
- **Database:** Belum ada PostgreSQL atau ORM.
- **Persistence:** `localStorage` (`lacakdesa_applications_v2`, `lacakdesa_notifications_v2`, `lacakdesa_logs_v2`, `lacakdesa_admin_v2`).
- **Mock Data:** `src/data/seed.ts` berisi data contoh (`Siti Aminah`, `Desa Karang Pucung`, `Desa Sabah Balau`, dll.).

### D. Security
- **Temuan Kritis untuk Tingkat Pemda:**
  1. Tidak ada server-side authentication/authorization; proteksi `/admin` hanya berupa redirect client-side di `AdminShell.tsx`.
  2. Tidak ada RBAC atau pembatasan scope wilayah (`Pemda > Kecamatan > Desa`).
  3. Tidak ada proteksi IDOR/BOLA pada akses pengajuan dan dokumen.
  4. NIK masih disimpan/ditampilkan di state klien tanpa enkripsi terautentikasi atau HMAC lookup.
  5. Upload file hanya divalidasi di client-side (`validateUploadFile`) tanpa private object storage.
- **Hal Positif:** Tidak ada secret/API key yang terekspos di repository; `.gitignore` dan `.env.example` sudah tersedia.

### E. Deployment
- **Vercel:** Build (`npm run build`), lint (`npm run lint`), dan unit/integration tests (`npm run test` — 9/9 passed) berjalan bersih dengan `@types/node@^24.0.0` dan `postcss.config.mjs`.
