# LAPORAN LENGKAP PROYEK — E-SURAT DESA
## Pelayanan Administrasi Desa Digital (Provinsi Lampung)

---

## BAB I — PENDAHULUAN
- **Latar Belakang:** Masyarakat desa di Provinsi Lampung menghadapi proses pengajuan surat yang manual, bolak-balik karena berkas kurang, serta ketiadaan transparansi status, terutama saat desa tujuan belum terhubung Dukcapil.
- **Tujuan Pengembangan:** Menyediakan platform **E-SURAT DESA** berbasis Mobile-First PWA (Masyarakat) dan Dashboard Desktop (Petugas Desa, Kecamatan, Pemda) untuk pengajuan, verifikasi dokumen, persetujuan, pemrosesan SKPWNI, dan pelacakan status secara transparan.
- **Ruang Lingkup:** 6 layanan utama (Surat Pindah/SKPWNI, Domisili, SKTM, Usaha, Kelahiran, Kematian) dengan arsitektur hybrid (Next.js di Vercel + API `/api/v1/*` + skema PostgreSQL Prisma).

## BAB II — ANALISIS KEBUTUHAN
- **Aktor & Role (RBAC):** `CITIZEN`, `VILLAGE_OPERATOR`, `VILLAGE_SECRETARY`, `VILLAGE_HEAD`, `DESTINATION_VILLAGE_OPERATOR`, `DISTRICT_ADMIN`, `PEMDA_ADMIN`, dan `SUPER_ADMIN`.
- **Kebutuhan Keamanan:** Password hashing `scrypt`, signed HTTP-only session cookie, isolasi wilayah (`Pemda > Kabupaten/Kota > Kecamatan > Desa`), validasi magic-bytes dokumen, dan redaksi PII pada log.

## BAB III — PERANCANGAN SISTEM
- **Arsitektur:** Modular Monolith pada Next.js 16 App Router (`src/app/*`, `src/server/*`, `prisma/schema.prisma`).
- **Database:** 19 tabel relasional (`provinces`, `regions`, `districts`, `villages`, `users`, `roles`, `permissions`, `role_permissions`, `user_assignments`, `citizens`, `service_types`, `applications`, `application_steps`, `status_history`, `documents`, `document_versions`, `approvals`, `audit_logs`, `system_settings`).
- **Alur SKPWNI 5 Tahap:** `SUBMITTED` → `UNDER_VERIFICATION` → `PENDING_DISTRICT_PROCESSING` → `DISTRICT_RECEIVED` → `DISTRICT_PROCESSING` → `PENDING_DESTINATION_VILLAGE` → `DESTINATION_VILLAGE_RECEIVED` → `DESTINATION_VILLAGE_PROCESSING` → `COMPLETED`.

## BAB IV — IMPLEMENTASI SISTEM
- **Frontend:** Public Landing Page (`/`), Login 2-Kolom + 3 Tombol Demo (`/masuk`), Registrasi + Password Strength + Demo OTP `123456` (`/daftar`), Wizard 4 Langkah kosong-by-default (`/ajukan/[slug]`), Pelacakan + WhatsApp `+6285709646253` (`/lacak`), Dashboard Desa (`/admin`, `/admin/analytics`, `/admin/masyarakat`, `/admin/layanan`, `/admin/petugas`, `/admin/whatsapp-test`, `/admin/log`), Dashboard Kecamatan (`/kecamatan`), dan Verifikasi QR Publik (`/verifikasi/[code]`).

## BAB V — PENGUJIAN DAN EVALUASI

| No | Fitur | Skenario Pengujian | Hasil yang Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Validasi & Format | NIK, WA, File JPG/PNG/PDF ≤ 5 MB | Validasi akurat | 6/6 unit test lulus | **PASS** |
| 2 | RBAC & Isolasi Wilayah | Akses lintas desa/kecamatan/warga | Ditolak (`403`/`404`) | 6/6 security test lulus | **PASS** |
| 3 | Workflow & Approval | Operator vs Kepala Desa + double-approval | Operator ditolak, Kades lulus | 3/3 test lulus | **PASS** |
| 4 | SKPWNI End-to-End | 5 tahap Desa Asal → Kecamatan → Desa Tujuan | Transisi berurutan | 2/2 E2E test lulus | **PASS** |
| 5 | Demo OTP `123456` & Password | Demo mode vs Production mode | Demo `123456` lulus, Prod ditolak | 3/3 test lulus | **PASS** |
| 6 | Production Build & Lint | `npm run lint` & `npm run build` | 0 errors | 0 errors (36/36 tests) | **PASS** |

## BAB VI — KESIMPULAN DAN SARAN
- **Kesimpulan:** Seluruh fondasi teknis, UI/UX responsif, RBAC, workflow SKPWNI, dan fitur demonstrasi telah terimplementasi dan teruji.
- **Keterbatasan:** Koneksi PostgreSQL staging/production, Private S3 Storage, dan WhatsApp Cloud API resmi masih menunggu kredensial dan persetujuan instansi Pemda Provinsi Lampung.
