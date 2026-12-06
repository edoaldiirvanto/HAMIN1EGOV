# PROJECT_AUDIT.md — LacakDesa v2.0

## 1. Kondisi Awal Project
- **Workspace:** `d:\ProjectEGOV`
- **File yang ditemukan:**
  - `PRD-LacakDesa.md` (842 baris, v2.0 — sumber kebenaran utama fitur, alur, data model, dan acceptance criteria)
  - `SKILL-LacakDesa-UIUX-Design.md` (564 baris — sumber kebenaran UI/UX, design system, 19 layar wajib, microcopy, dan aksesibilitas)
- **Source code:** Belum ada aplikasi yang terpasang di workspace (greenfield project).
- **Environment:** Node.js `v24.15.0`, npm `11.12.1`, Git `2.54.0`.

## 2. Teknologi yang Dipilih
Karena workspace masih kosong, dipilih stack yang stabil, modern, cepat dikembangkan, dan mudah didemonstrasikan:
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS + CSS Custom Properties untuk Design Tokens ("Modern Government × Human-Centered Design")
- **Typography:** Google Fonts (`Plus Jakarta Sans`, `Inter`, `IBM Plex Mono`)
- **Icons:** `lucide-react` (outline, stroke 1.5px)
- **State & Persistence:** React Context / Store terpusat dengan sinkronisasi `localStorage` + seed data deterministik agar konsisten antara area Warga (Mobile PWA) dan Petugas (Admin Desktop).
- **Testing:** `vitest` + `@testing-library/react` untuk Unit & Integration test, serta `playwright` untuk E2E & Responsive testing.

## 3. Fitur yang Sudah Tersedia
- Belum ada (project baru).

## 4. Fitur yang Belum Tersedia (Target Implementasi)
- **13 Layar Mobile Warga (PWA):**
  1. Beranda (CTA utama Ajukan Surat Baru, CTA sekunder Lacak Pengajuan, Pengajuan Terakhir, Layanan Populer)
  2. Pilih Layanan (6 layanan: Pindah, Domisili, SKTM, Usaha, Kelahiran, Kematian)
  3. Wizard 1/4 — Data Diri (autofill NIK simulasi, read-only default + edit, validasi)
  4. Wizard 2/4 — Detail Permohonan (field dinamis per layanan, searchable desa tujuan, warning dini integrasi Dukcapil)
  5. Wizard 3/4 — Upload Berkas (checklist wajib, JPG/PNG/PDF maks 5 MB, preview, hapus, validasi)
  6. Wizard 4/4 — Review & Konfirmasi (ringkasan expandable, tombol edit per bagian, checkbox pernyataan)
  7. Halaman Sukses (nomor `LD-YYYYMMDD-XXXX`, copy 1-tap, warning amber jika belum terhubung, CTA Lacak & Beranda)
  8. Hasil Pelacakan — Happy Path (kartu ringkasan + stepper 5 tahap)
  9. Hasil Pelacakan — Tertahan (Variant A: desa belum terhubung, Variant B: berkas kurang + aksi kontekstual)
  10. Detail Tahapan — Bottom Sheet (petugas, catatan, timestamp, estimasi, aksi)
  11. Notifikasi WhatsApp Preview (header `#075E54`, bubble `#DCF8C6`, label simulasi jelas)
  12. Bantuan & FAQ (search bar, 6 FAQ accordion, kontak admin via WA)
  13. Profil & Riwayat (NIK & telepon masked, riwayat pengajuan, CTA Ajukan Surat Baru)
- **6 Layar Desktop Petugas (Admin):**
  14. Login Admin (simulasi, validasi, error/loading state)
  15. Dashboard Daftar Pengajuan (summary cards, tabel, search, filter status, sorting, badge integrasi)
  16. Dashboard Empty State (ilustrasi + pesan kontekstual saat data kosong)
  17. Detail Pengajuan (info pemohon, dokumen, integrasi, timeline, tombol update status)
  18. Modal Peringatan Integrasi (muncul saat memproses pengajuan ke desa belum terhubung: "Lanjutkan & Cetak Manual" / "Batal")
  19. Log Aktivitas (audit trail perubahan status, filter tanggal, aksi, dan search)

## 5. Bug yang Ditemukan
- N/A (belum ada kode existing).

## 6. Risiko Teknis & Mitigasi
- **Konsistensi Data Warga vs Petugas:** Dimodelkan dengan single source of truth di `localStorage` + event listener `storage` / shared store sehingga perubahan status di Admin langsung terlihat di Pelacakan Warga.
- **Simulasi Integrasi:** Dukcapil, OpenSID, OTP (`123456`), dan WhatsApp API bersifat simulasi. Akan diberi label eksplisit agar tidak menyesatkan.
- **Upload File di Browser:** File preview disimpan sebagai object URL / metadata di state & `localStorage` (tanpa menyimpan binary besar ke `localStorage` agar tidak melebihi kuota 5 MB).

## 7. Skill Antigravity yang Digunakan
- `frontend-design`: Memastikan antarmuka memiliki hierarki visual yang kuat, tidak generik, dan sesuai prinsip Modern Government × Human-Centered Design.
- `test-driven-development`: Menulis unit test terlebih dahulu untuk validasi NIK, nomor pengajuan, upload file, dan business rules sebelum/bersamaan dengan implementasi.
- `webapp-testing`: Memvalidasi alur E2E dan responsivitas di berbagai viewport (360px, 390px, 768px, 1280px, 1440px).

## 8. Rencana Implementasi
1. Inisialisasi proyek Next.js + TypeScript + Tailwind CSS + Lucide Icons + Vitest.
2. Konfigurasi Design Tokens (`#1E40AF`, `#FEFEFC`, Plus Jakarta Sans, Inter, IBM Plex Mono).
3. Implementasi Data Model, Seed Data (`LD-20250115-0042`), Validation, dan Store (TDD).
4. Implementasi 13 Layar Mobile Warga + Bottom Navigation + Bottom Sheet + Toast.
5. Implementasi 6 Layar Desktop Petugas + Sidebar + Modal Peringatan Integrasi.
6. Pengujian Unit, Integration, E2E, Negative, dan Responsive.
7. Audit UI/UX, Production Build, dan penyusunan dokumentasi akhir.
