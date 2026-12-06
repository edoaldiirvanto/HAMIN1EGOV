# DEMO_GUIDE.md — Panduan Presentasi LacakDesa v2.0

## Data & Akun Demo
- **Pemohon:** Siti Aminah (`NIK: 1802012345671234`)
- **Nomor Pengajuan Siap Lacak:**
  - `LD-20250115-0042` — Surat Pindah ke Desa Sabah Balau (Diproses Kecamatan, Belum Terhubung)
  - `LD-20250114-0038` — Surat Pindah ke Desa Hanura (Tertahan: Desa Belum Terhubung)
  - `LD-20250113-0029` — SKTM (Tertahan: Berkas Kurang)
- **OTP Simulasi:** `123456`
- **Login Petugas:** `andi.petugas` / `lacakdesa2025`

## Skenario Demo A — Warga Mengajukan Surat (2–3 Menit)
1. Buka `/` (Beranda) → klik **Ajukan Surat Baru**.
2. Pilih **Surat Pindah**.
3. Step 1/4: Periksa autofill data diri Siti Aminah → klik **Lanjutkan**.
4. Step 2/4: Cari dan pilih **Desa Sabah Balau** → tunjukkan banner peringatan *"Desa tujuan belum terhubung sistem..."* → isi tanggal → klik **Lanjutkan**.
5. Step 3/4: Unggah 4 berkas demo (JPG/PNG/PDF) → klik **Lanjutkan**.
6. Step 4/4: Centang pernyataan kebenaran data → klik **Kirim Pengajuan**.
7. Di Halaman Sukses, salin nomor pengajuan baru, lalu klik **Lacak Pengajuan Ini**.

## Skenario Demo B — Warga Melacak Pengajuan (1–2 Menit)
1. Buka `/lacak`, masukkan `LD-20250115-0042` → klik **Lacak**.
2. Tunjukkan 5 tahapan stepper, ketuk salah satu tahap untuk membuka **Bottom Sheet Detail**.
3. Klik **Lihat Preview Notifikasi WhatsApp** untuk menunjukkan komunikasi proaktif.

## Skenario Demo C — Petugas Memproses Pengajuan (1–2 Menit)
1. Buka `/admin/login` → masuk dengan `andi.petugas` / `lacakdesa2025`.
2. Tunjukkan summary cards dan tabel pengajuan dengan badge integrasi.
3. Buka detail pengajuan dengan desa tujuan **Belum Terhubung** → klik aksi proses → tunjukkan **Modal Peringatan Integrasi** → klik **Lanjutkan & Cetak Manual**.
4. Buka **Log Aktivitas** (`/admin/log`) untuk melihat catatan audit, lalu kembali ke `/lacak` untuk membuktikan konsistensi status.
