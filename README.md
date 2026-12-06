# LacakDesa v2.0 — Sistem Pengajuan & Pelacakan Layanan Administrasi Desa

LacakDesa v2.0 adalah aplikasi web **end-to-end** untuk pengajuan surat administrasi desa dan pelacakan status secara transparan bagi warga Provinsi Lampung, dilengkapi dengan Dashboard Admin Desktop untuk petugas desa.

## Fitur Utama
- **Warga (Mobile-First PWA):**
  - Beranda dengan prioritas *submission-first* ("Ajukan Surat Baru" & "Lacak Pengajuan").
  - 6 Jenis Layanan: Surat Pindah (SKPWNI), Domisili, SKTM, Usaha, Kelahiran, Kematian.
  - Wizard 4 Langkah: Data Diri (autofill NIK simulasi + edit), Detail Permohonan (desa tujuan searchable + peringatan dini Dukcapil), Upload Berkas (JPG/PNG/PDF maks 5 MB dengan preview), Review & Konfirmasi.
  - Halaman Sukses dengan nomor unik `LD-YYYYMMDD-XXXX` & copy 1-tap.
  - Pelacakan via Nomor Pengajuan atau NIK (OTP simulasi `123456`).
  - Stepper 5 tahap + Detail Tahapan (Bottom Sheet) + Status Tertahan (Desa belum terhubung / Berkas kurang).
  - Simulasi Preview Notifikasi WhatsApp, Bantuan & FAQ, serta Profil & Riwayat.
- **Petugas (Admin Desktop):**
  - Login Admin (simulasi).
  - Dashboard Daftar Pengajuan (summary cards, search, filter status, sorting, empty state).
  - Detail Pengajuan & Update Status dengan Modal Peringatan Integrasi ("Lanjutkan & Cetak Manual").
  - Log Aktivitas (audit trail dengan filter & search).

## Teknologi
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS + Design Tokens ("Modern Government × Human-Centered Design")
- Lucide Icons (`lucide-react`)
- Vitest + React Testing Library

## Cara Menjalankan
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` untuk tampilan Warga, atau `http://localhost:3000/admin` untuk Portal Petugas.

## Cara Build & Test
```bash
npx vitest run
npm run build
```

## Akun Demo Petugas (Simulasi)
- **Username:** `andi.petugas`
- **Password:** `lacakdesa2025`
- **OTP Simulasi Warga (Lacak via NIK):** `123456`
