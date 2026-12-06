# TEST_REPORT.md — LacakDesa v2.0

## 1. Unit & Integration Testing (Vitest)
Perintah: `npx vitest run`
- **Status:** **PASSED (9/9 tests, 2 test files)**
  - `src/lib/__tests__/validation.test.ts` (6 tests): format nomor `LD-YYYYMMDD-XXXX`, validasi NIK 16 digit, validasi WhatsApp, validasi upload file (JPG/PNG/PDF, maks 5 MB), masking NIK & telepon, format tanggal Indonesia.
  - `src/lib/__tests__/store.integration.test.tsx` (3 tests): pengajuan baru ke desa belum terhubung menghasilkan nomor unik + notifikasi WA + log; update status admin tersinkronisasi ke data pengajuan & log; autentikasi admin demo & penolakan kredensial salah.

## 2. Production Build & TypeScript Check
Perintah: `npm run build`
- **Status:** **PASSED** (0 TypeScript errors, 11/11 routes generated).

## 3. Catatan Pengujian Browser (E2E / Responsive)
- Pengujian otomatis browser (Playwright) belum dijalankan pada sesi ini; verifikasi UI/UX dilakukan melalui audit komponen responsif (mobile-first `max-w-[480px]` untuk warga dan layout sidebar desktop `max-w-7xl` untuk petugas).
