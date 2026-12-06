---
title: "PRD — LacakDesa"
subtitle: "Sistem Pengajuan & Pelacakan Layanan Administrasi Desa"
version: "2.0"
status: "Draft untuk Tugas Perancangan UI/UX Sistem Layanan Pemerintahan Digital"
author: "[Nama Kelompok]"
date: "[Tanggal]"
platform: "Mobile-first PWA (warga) + Dashboard Admin Desktop (petugas)"
theme: "Desa Digital — Full-Service Submission & Transparansi Status"
context: "Provinsi Lampung"
changelog: "v2.0 — Scope diperluas dari tracking-only menjadi full-service (pengajuan + pelacakan). Design system direvisi. Layar wajib dari 11 menjadi 19."
---

# PRD — LacakDesa v2.0
## Sistem Pengajuan & Pelacakan Layanan Administrasi Desa

> **Version:** 2.0 · **Status:** Draft · **Platform:** Mobile-first PWA + Dashboard Admin Desktop

---

## Daftar Isi

1. [Ringkasan Eksekutif](#1-ringkasan-eksekutif)
2. [Latar Belakang & Problem Statement](#2-latar-belakang--problem-statement)
3. [Tujuan & Sasaran](#3-tujuan--sasaran)
4. [Target Pengguna & Persona](#4-target-pengguna--persona)
5. [Scope](#5-scope)
6. [User Stories](#6-user-stories)
7. [Functional Requirements](#7-functional-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [User Flow Utama](#9-user-flow-utama-alur-demo)
10. [Information Architecture](#10-information-architecture)
11. [UI/UX Requirements](#11-uiux-requirements)
12. [Data Model (Simulasi)](#12-data-model-simulasi)
13. [Strategi Simulasi Integrasi](#13-strategi-simulasi-integrasi)
14. [Metrik Keberhasilan](#14-metrik-keberhasilan)
15. [Timeline & Milestone](#15-timeline--milestone)
16. [Risiko & Asumsi](#16-risiko--asumsi)
17. [Traceability Matrix](#17-traceability-matrix)
18. [Appendix](#18-appendix)

---

## 1. Ringkasan Eksekutif

**LacakDesa** adalah sistem layanan administrasi desa **end-to-end** yang memungkinkan warga **mengajukan surat dari rumah** dan **melacak status secara transparan** hingga selesai. Sistem ini menjembatani fragmentasi sistem informasi antar-desa dan antar-instansi di Provinsi Lampung melalui pendekatan yang *mengakui keterbatasan* alih-alih berpura-pura semuanya sudah terintegrasi.

### 🆕 Perubahan dari v1.0
Versi sebelumnya hanya mencakup **pelacakan status**. Berdasarkan review, scope diperluas menjadi **full-service** karena:
1. Masalah utama di lapangan bukan sekadar "tidak tahu status", tetapi **proses pengajuan manual yang memakan waktu** (antre, bolak-balik, berkas kurang).
2. Aplikasi tracking-only tidak menyelesaikan akar masalah — hanya *mengobservasi* masalah.
3. Untuk expo, alur demo "ajukan dari HP dalam 3 menit → pantau status" jauh lebih meyakinkan daripada "lihat status saja".

### Nilai Inti
> **Transparansi dari awal hingga akhir** — warga tahu *apa yang harus disiapkan* sebelum mengajukan, *sedang di mana* pengajuannya, dan *apa yang harus dilakukan* jika tertahan. Petugas mendapat peringatan dini saat ada potensi kegagalan integrasi.

### 🆕 Fitur Utama
1. **Ajukan Surat** — wizard 4 langkah dari HP (pilih layanan → data diri → detail → upload berkas → kirim).
2. **Lacak Pengajuan** — stepper transparan 5 tahap dengan estimasi waktu & status khusus "tertahan".
3. **Notifikasi WhatsApp** — update proaktif setiap perubahan status.
4. **Dashboard Petugas** — kelola pengajuan + indikator status integrasi desa tujuan.
5. **Peringatan Dini Integrasi** — warga diberi tahu *sebelum* mengajukan jika desa tujuan belum terhubung Dukcapil.

---

## 2. Latar Belakang & Problem Statement

### 2.1 Konteks

Provinsi Lampung memiliki **2.446 desa** di 13 kabupaten dan diklaim sebagai salah satu provinsi dengan desa digital terbanyak. Namun, digitalisasi yang masif tidak otomatis menghasilkan pengalaman pengguna yang baik. Sebagian besar inovasi desa digital di Lampung berfokus pada **digitalisasi pencatatan internal** (OpenSID), bukan pada **pengalaman warga**.

### 2.2 🆕 Bukti Masalah (diperluas dari v1.0)

| # | Temuan | Sumber/Konteks | Kategori |
|---|--------|----------------|----------|
| 1 | Aplikasi **"Pak Kades"** (Lampung Selatan) gagal memproses surat pindah jika desa tujuan belum terhubung Dukcapil; warga kembali ke proses manual | Kasus aplikasi kependudukan | Integrasi |
| 2 | **Fragmentasi sistem informasi** menyebabkan birokrasi berlapis dan pelayanan lamban | Riset Desa Kelau, Lampung Selatan | Integrasi |
| 3 | Warga **tidak tahu sejauh mana** proses pengajuan dan harus bolak-balik ke kantor desa | Keluhan umum warga desa | Tracking |
| 4 | Resistensi & kebingungan pengguna lansia/gaptek terhadap layanan digital | Desa Hanura, Pesawaran | Inklusivitas |
| 5 | Sistem yang silo menciptakan **ilusi kemudahan** lalu membuang warga ke titik nol | Observasi alur aplikasi existing | Integrasi |
| 🆕 6 | Warga harus **datang ke kantor desa** untuk mengajukan surat karena tidak ada kanal pengajuan online | Keluhan umum warga desa | Submission |
| 🆕 7 | **Berkas kurang** baru diketahui setelah warga datang, menyebabkan bolak-balik | Observasi alur manual | Submission |
| 🆕 8 | **Tidak ada estimasi waktu** yang jelas di setiap tahapan, warga tidak bisa merencanakan | Observasi alur manual | Tracking |

### 2.3 🆕 Problem Statement (direvisi)

> **Warga desa di Provinsi Lampung menghadapi dua masalah berlapis dalam mengurus surat: (1) proses pengajuan yang manual dan memakan waktu — harus datang ke kantor desa, antre, dan sering bolak-balik karena berkas kurang — serta (2) ketiadaan visibilitas terhadap progres pengajuan setelah dikirim. Ketika terjadi kegagalan di tengah alur (umumnya karena desa tujuan belum terintegrasi dengan Dukcapil), warga tidak mendapat peringatan dini dan terpaksa mengulang proses secara manual. Petugas desa pun tidak memiliki alat untuk mengelola ekspektasi warga maupun mengelola pengajuan secara terpusat.**

### 2.4 "How Might We"

- 🆕 HMW memungkinkan warga **mengajukan surat dari rumah** tanpa harus datang ke kantor desa?
- 🆕 HMW memastikan warga **tahu berkas apa yang dibutuhkan** sebelum mengajukan, agar tidak bolak-balik?
- HMW membuat progres pengajuan **terlihat jelas** oleh warga tanpa harus mengubah sistem backend yang terfragmentasi?
- HMW memberi tahu warga **lebih awal** jika ada potensi kegagalan (desa tujuan belum terhubung)?
- HMW memanfaatkan **kanal yang sudah familiar** (WhatsApp) agar transparansi tidak menambah beban belajar?

---

## 3. Tujuan & Sasaran

### 3.1 Tujuan Produk

1. 🆕 **Memungkinkan pengajuan surat secara mandiri dari HP** tanpa harus datang ke kantor desa.
2. 🆕 **Mengurangi bolak-balik** akibat berkas kurang melalui checklist & upload di awal.
3. Memberikan **visibilitas penuh** atas status pengajuan surat kepada warga.
4. Mengurangi **kunjungan berulang** ke kantor desa untuk sekadar bertanya status.
5. Mengelola ekspektasi warga terhadap **keterbatasan integrasi** sistem.
6. Membantu petugas desa **mengelola pengajuan & komunikasi** secara terpusat.

### 3.2 Sasaran Terukur

| Metrik | Baseline (asumsi riset) | Target |
|--------|-------------------------|--------|
| 🆕 Waktu menyelesaikan pengajuan surat dari HP | 20–30 menit (datang + antre + isi form) | ≤ 5 menit |
| 🆕 Jumlah bolak-balik akibat berkas kurang | 1–2x per pengajuan | 0x |
| 🆕 Task success rate wizard pengajuan | — | ≥ 85% |
| Task success rate pelacakan status | — | ≥ 90% |
| Waktu menemukan status pengajuan | ~10 menit (datang & tanya) | ≤ 60 detik |
| SUS Score | — | ≥ 75 |
| Jumlah kunjungan fisik untuk cek status | 2–3x per pengajuan | 0x (semua via sistem) |
| Pemahaman status "tertahan karena desa belum terhubung" | 0% | ≥ 80% pengguna paham |

> **Catatan:** Baseline bersifat asumsi dari riset kualitatif; metrik final dikunci setelah usability testing.

---

## 4. Target Pengguna & Persona

### 4.1 Persona Primer — Warga

**Persona 1: Bu Siti (38 tahun, Ibu Rumah Tangga, Lampung Selatan)**
- **Tujuan:** Mengurus surat pindah karena ikut suami pindah tugas.
- **Perilaku digital:** Aktif WhatsApp & marketplace; jarang pakai aplikasi pemerintah.
- **Pain point:** 🆕 Sudah 2x bolak-balik karena berkas kurang. Tidak tahu kapan surat selesai. Pernah gagal karena desa tujuan belum terhubung, tidak diberi tahu.
- **Kebutuhan:** 🆕 Bisa ajukan dari HP tanpa antre, tahu berkas yang dibutuhkan, tahu status terkini, dapat notifikasi jika ada masalah.

**Persona 2: Pak Budi (62 tahun, Pensiunan, Literasi Digital Rendah)**
- **Tujuan:** Mengurus surat keterangan domisili.
- **Perilaku digital:** Hanya WhatsApp, teks kecil sulit dibaca.
- **Pain point:** Bingung dengan aplikasi berbelit; lebih memilih bertanya langsung.
- **Kebutuhan:** 🆕 Wizard sederhana dengan panduan visual, teks besar, notifikasi WA jelas.

### 4.2 Persona Sekunder — Petugas Desa

**Persona 3: Mas Andi (28 tahun, Operator Desa)**
- **Tujuan:** Memproses pengajuan warga secara cepat & akuntabel.
- **Pain point:** 🆕 Tidak ada dashboard terpusat; mencatat manual di buku; sulit memberi tahu warga jika ada kendala integrasi.
- **Kebutuhan:** 🆕 Dashboard admin dengan daftar pengajuan, tombol update status, **indikator status integrasi desa tujuan**, dan **log audit**.

### 4.3 Persona Tersier (di luar scope MVP)
- Petugas Kecamatan/Dukcapil.

---

## 5. Scope

### 5.1 In-Scope (MVP)

#### 🆕 Modul Warga — Submission (BARU)
- [ ] Beranda dengan dua CTA utama: "Ajukan Surat" & "Lacak Pengajuan"
- [ ] Pilih jenis layanan (6 layanan: Pindah, Domisili, SKTM, Usaha, Kelahiran, Kematian)
- [ ] Wizard 4 langkah: Data Diri → Detail Permohonan → Upload Berkas → Review & Kirim
- [ ] Autofill data diri dari NIK (simulasi)
- [ ] Upload berkas (JPG/PNG/PDF, maks 5 MB) dengan preview
- [ ] Review & konfirmasi sebelum kirim
- [ ] Halaman sukses dengan nomor pengajuan unik + copy
- [ ] **Peringatan dini**: jika desa tujuan belum terhubung, tampilkan warning di wizard Step 2

#### Modul Warga — Tracking (existing v1.0)
- [ ] Lacak via nomor pengajuan / NIK (OTP simulasi)
- [ ] Hasil pelacakan: kartu ringkasan + stepper vertikal 5 tahap
- [ ] Detail per tahapan (bottom sheet)
- [ ] Status khusus "tertahan" dengan penjelasan kontekstual
- [ ] Tombol aksi kontekstual ("Unggah Berkas Tambahan" jika berkas kurang)
- [ ] Simulasi notifikasi WhatsApp + history
- [ ] Halaman bantuan (FAQ + WhatsApp admin)
- [ ] Profil & riwayat pengajuan

#### Modul Petugas (existing v1.0)
- [ ] Login (simulasi)
- [ ] Dashboard daftar pengajuan dengan filter & search
- [ ] Detail pengajuan + tombol update status
- [ ] **Indikator status integrasi desa tujuan** (🔗 Terhubung / ⚠️ Belum Terhubung)
- [ ] Peringatan dini saat memproses pengajuan ke desa yang belum terhubung
- [ ] Log aktivitas / audit trail

### 5.2 Out-of-Scope (dinyatakan eksplisit di laporan)

- Integrasi backend nyata dengan Dukcapil/OpenSID
- Autentikasi & otorisasi produksi (SSO, e-KTP)
- Modul pembayaran (retribusi)
- Aplikasi native iOS/Android
- Multi-bahasa selain Indonesia
- Modul tracking untuk petugas kecamatan
- Chat real-time dengan petugas

### 5.3 🆕 Alasan Scope

Fokus pada **dua alur utama utuh** yang didemonstrasikan end-to-end:
1. **Alur Submission**: Beranda → Pilih Layanan → Wizard 4 langkah → Sukses
2. **Alur Tracking**: Input nomor → Hasil → Detail → Notifikasi WA

Sesuai ketentuan tugas: *"Minimal terdapat satu alur layanan utama yang dapat didemonstrasikan secara utuh."* Kami mendemonstrasikan **dua alur** untuk memperkuat cerita.

---

## 6. User Stories

### 6.1 🆕 Warga — Submission (BARU)

| ID | User Story | Prioritas |
|----|-----------|-----------|
| US-S1 | Sebagai warga, saya ingin **mengajukan surat dari HP** agar tidak perlu antre di kantor desa. | Must |
| US-S2 | Sebagai warga, saya ingin **melihat daftar layanan** yang tersedia agar tahu apa saja yang bisa diurus. | Must |
| US-S3 | Sebagai warga, saya ingin **data diri terisi otomatis** dari NIK agar tidak perlu mengetik ulang. | Must |
| US-S4 | Sebagai warga, saya ingin **tahu berkas apa yang dibutuhkan** sebelum mengajukan agar tidak bolak-balik. | Must |
| US-S5 | Sebagai warga, saya ingin **mengunggah berkas dari galeri/kamera** dengan mudah. | Must |
| US-S6 | Sebagai warga, saya ingin **mereview pengajuan sebelum kirim** agar yakin data benar. | Must |
| US-S7 | Sebagai warga, saya ingin **mendapat nomor pengajuan** setelah kirim agar bisa melacak. | Must |
| US-S8 | Sebagai warga, saya ingin **diberi tahu lebih awal** jika desa tujuan belum terhubung, **sebelum** saya kirim. | Must |
| US-S9 | Sebagai warga, saya ingin **menyimpan draf** pengajuan agar bisa dilanjutkan nanti. | Could |
| US-S10 | Sebagai warga, saya ingin **melihat estimasi waktu** setiap layanan agar bisa merencanakan. | Should |

### 6.2 Warga — Tracking

| ID | User Story | Prioritas |
|----|-----------|-----------|
| US-W1 | Sebagai warga, saya ingin memasukkan nomor pengajuan agar bisa melihat status terkini. | Must |
| US-W2 | Sebagai warga, saya ingin melihat visualisasi tahapan (stepper) agar tahu sedang di tahap mana. | Must |
| US-W3 | Sebagai warga, saya ingin mendapat estimasi waktu di setiap tahapan. | Must |
| US-W4 | Sebagai warga, saya ingin mendapat notifikasi WhatsApp saat status berubah. | Must |
| US-W5 | Sebagai warga, saya ingin diberi tahu jika ada masalah (tertahan/berkas kurang). | Must |
| US-W6 | Sebagai warga lansia, saya ingin antarmuka dengan teks besar & tombol jelas. | Should |
| US-W7 | Sebagai warga, saya ingin melacak dengan NIK jika lupa nomor pengajuan. | Should |
| US-W8 | Sebagai warga, saya ingin mengunggah berkas tambahan langsung dari halaman pelacakan. | Should |
| US-W9 | Sebagai warga, saya ingin menghubungi admin desa via WA dari halaman bantuan. | Could |

### 6.3 Petugas Desa

| ID | User Story | Prioritas |
|----|-----------|-----------|
| US-A1 | Sebagai petugas, saya ingin melihat daftar semua pengajuan agar bisa memprosesnya. | Must |
| US-A2 | Sebagai petugas, saya ingin mengubah status pengajuan agar warga mendapat update. | Must |
| US-A3 | Sebagai petugas, saya ingin melihat status integrasi desa tujuan agar bisa mengelola ekspektasi warga. | Must |
| US-A4 | Sebagai petugas, saya ingin mendapat peringatan saat memilih desa tujuan yang belum terhubung. | Must |
| US-A5 | Sebagai petugas, saya ingin melihat log aktivitas agar bisa audit jejak pengajuan. | Should |
| US-A6 | Sebagai petugas, saya ingin memfilter pengajuan berdasarkan status. | Should |

---

## 7. Functional Requirements

### 7.1 🆕 Modul Warga — Submission (BARU)

#### 🆕 FR-S1: Beranda & Pilih Layanan
- Beranda dengan dua CTA: **"Ajukan Surat Baru"** (primary) & **"Lacak Pengajuan"** (secondary)
- Section "Pengajuan Terakhir" (jika ada riwayat)
- Section "Layanan Populer" (horizontal scroll, 4–6 kartu layanan)
- Halaman "Pilih Layanan": grid kartu dengan ikon, nama, estimasi waktu

**Acceptance Criteria:**
- Given warga baru, when buka app, then lihat Beranda dengan CTA "Ajukan Surat Baru" jelas dalam ≤ 3 detik.
- Given warga pilih layanan, when tap, then masuk ke wizard Step 1 dengan layanan terpilih.

#### 🆕 FR-S2: Wizard Step 1/4 — Data Diri
- Field autofill dari NIK: NIK, Nama, Tempat/Tanggal Lahir, Alamat, No. WhatsApp
- Masing-masing field punya edit icon (read-only default)
- Link "Data tidak sesuai? Perbarui di kantor desa"
- Progress bar horizontal: 1/4

**Acceptance Criteria:**
- Given NIK terdaftar, when masuk Step 1, then field terisi otomatis dalam ≤ 1 detik.
- Given warga tap edit, when mengubah field, then data tersimpan di state (simulasi).

#### 🆕 FR-S3: Wizard Step 2/4 — Detail Permohonan
- **Untuk Surat Pindah**:
  - Dropdown desa tujuan (searchable)
  - **🆕 Peringatan dini**: jika desa tujuan `terhubungDukcapil = false`, tampilkan badge ⚠️ "Belum Terhubung Dukcapil" + info text: *"Desa tujuan belum terhubung sistem. Proses akan dilanjutkan manual. Anda akan dihubungi petugas."*
  - Radio alasan pindah: Pekerjaan / Pendidikan / Keluarga / Lainnya
  - Textarea keterangan tambahan (opsional)
  - Date picker rencana tanggal pindah
- **Untuk layanan lain**: field disesuaikan (mis. SKTM: penghasilan; Usaha: jenis usaha)

**Acceptance Criteria:**
- Given warga pilih desa belum terhubung, when memilih, then warning muncul **sebelum** bisa lanjut (tidak blocking, tapi eksplisit).
- Given warga lanjut, when isi semua field wajib, then button "Lanjutkan" enabled.

#### 🆕 FR-S4: Wizard Step 3/4 — Upload Berkas
- Checklist dokumen wajib per layanan (mis. Surat Pindah: KTP, KK, Surat Pengantar RT/RW, Surat Pernyataan Pindah)
- Setiap item: upload card dengan preview thumbnail + filename + size + delete icon
- Format: JPG/PNG/PDF, maks 5 MB per file
- Client-side validation (format & size) dengan error message jelas
- Progress bar 3/4

**Acceptance Criteria:**
- Given file > 5 MB, when upload, then error "File terlalu besar (maks 5 MB)".
- Given semua berkas terunggah, when lengkap, then button "Lanjutkan" enabled.
- Given berkas kurang, when tap Lanjutkan, then tooltip "Lengkapi semua berkas".

#### 🆕 FR-S5: Wizard Step 4/4 — Review & Konfirmasi
- Summary cards expandable: Jenis Layanan, Data Diri, Desa Tujuan (dengan badge integrasi), Berkas, Estimasi
- Setiap card punya edit icon → kembali ke step terkait
- Checkbox "Saya menyatakan data yang diisi benar" (required)
- Progress bar 4/4

**Acceptance Criteria:**
- Given checkbox belum dicentang, when tap "Kirim", then button disabled.
- Given semua terisi, when tap "Kirim", then loading state ≤ 2 detik → halaman Sukses.

#### 🆕 FR-S6: Halaman Sukses
- Checkmark illustration
- H1 "Pengajuan Terkirim!"
- Tracking number card (IBM Plex Mono, 24px) + copy icon
- Detail: Jenis, Desa Tujuan, Estimasi Selesai
- **Jika desa belum terhubung**: amber banner info
- CTA: "Lacak Pengajuan Ini" (primary) & "Kembali ke Beranda" (secondary link)
- Info: "Kami akan mengirim update via WhatsApp ke 62812••••••1234"

**Acceptance Criteria:**
- Given pengajuan terkirim, when halaman Sukses tampil, then nomor tracking dapat di-copy dalam 1 tap.
- Given tap "Lacak", then navigasi ke halaman hasil pelacakan pengajuan tersebut.

### 7.2 Modul Warga — Tracking

#### FR-W1: Input & Pencarian Pengajuan
- Input field besar untuk nomor pengajuan (format: `LD-YYYYMMDD-XXXX`)
- Alternatif: input NIK → trigger modal OTP (simulasi 6 digit, kode `123456`)
- Validasi input: format & keberadaan nomor
- Empty state & error state jelas

**Acceptance Criteria:**
- Given nomor valid, when dicari, then tampil halaman hasil dalam ≤ 2 detik.
- Given nomor tidak ditemukan, when dicari, then tampil pesan "Nomor pengajuan tidak ditemukan. Periksa kembali atau hubungi desa." + tombol bantuan.

#### FR-W2: Kartu Ringkasan Pengajuan
- Jenis surat, nomor pengajuan, tanggal, status terkini (badge berwarna), estimasi selesai

#### FR-W3: Stepper Progres Multi-Tahap

Tahapan untuk **Surat Pindah**:
1. Diajukan di Desa Asal ✅
2. Diverifikasi Desa Asal ✅
3. Diproses Kecamatan (SKPWNI) ⏳
4. Diterima Desa Tujuan ⚪
5. Selesai ⚪

Setiap tahap: ikon status, timestamp, estimasi, keterangan singkat. Progress bar horizontal di atas stepper (mis. "Tahap 3 dari 5 · Estimasi selesai 17 Jan").

#### FR-W4: Detail Tahapan (Bottom Sheet)
- Nama petugas, catatan, estimasi tahap berikutnya, tombol aksi kontekstual

#### FR-W5: Status Khusus "Tertahan"
- **Variant A — Desa tujuan belum terhubung**: step 4 = ⚠️ + banner penjelasan + link "Hubungi Admin Desa"
- **Variant B — Berkas kurang**: step 3 = ⚠️ + banner + tombol "Unggah Berkas Tambahan"

#### FR-W6: Notifikasi WhatsApp Preview
- Chat bubble style WA (light green) + timestamp + history
- Tombol "Buka di WhatsApp"

#### FR-W7: Halaman Bantuan
- FAQ accordion (5–7 pertanyaan), search bar
- Tombol "Hubungi Admin Desa via WhatsApp"

#### FR-W8: Aksesibilitas
- Teks minimum 16px, opsi perbesar
- Kontras WCAG AA
- Tombol min 44×44px
- Label jelas pada ikon

#### FR-W9: Profil & Riwayat
- Profil: avatar, nama, NIK masked, phone
- Riwayat: list pengajuan tersimpan dengan status pill
- CTA "+ Ajukan Surat Baru"

### 7.3 Modul Petugas (Admin Desktop)

#### FR-A1: Dashboard Daftar Pengajuan
- Tabel: No. Pengajuan | Jenis Surat | Pemohon | Desa Tujuan | Status | Integrasi | Aksi
- Filter status (Semua/Baru/Diproses/Tertahan/Selesai)
- Search by nama/nomor
- Summary stat cards (Total, Diproses, Tertahan, Selesai)

#### FR-A2: Update Status
- Tombol aksi per pengajuan (sesuai tahap berikutnya)
- Konfirmasi modal sebelum update
- Setelah update: notifikasi WA terkirim (simulasi toast)

#### FR-A3: Indikator Status Integrasi Desa Tujuan
- Badge 🔗 Terhubung (hijau) / ⚠️ Belum Terhubung (oranye)
- Muncul di tabel & detail

#### FR-A4: Peringatan Dini
- Modal warning saat petugas memilih desa belum terhubung
- Opsi: [Lanjutkan & Cetak Manual] / [Batal]

#### FR-A5: Log Aktivitas
- Timeline perubahan status per pengajuan
- Halaman full log: filter tanggal, aksi, search

#### FR-A6: Login Simulasi
- Hardcoded user untuk demo

---

## 8. Non-Functional Requirements

| Kategori | Requirement |
|----------|-------------|
| **Performance** | Waktu muat halaman ≤ 3 detik pada 3G (simulasi) |
| **Aksesibilitas** | WCAG 2.1 AA; teks ≥16px; kontras ≥4.5:1; target tap ≥44px |
| **Responsivitas** | Mobile-first (360px), tablet (768px), desktop (1280px) |
| **Bahasa** | Bahasa Indonesia, tone ramah & sederhana (hindari jargon) |
| **Privasi** | NIK di-mask (`1802••••••••1234`); OTP simulasi |
| **Kompatibilitas** | Chrome, Safari, Firefox modern; PWA-installable |
| **Reliability** | Graceful degradation: error state jelas; empty state informatif |
| **🆕 Upload** | File JPG/PNG/PDF, maks 5 MB; client-side validation; preview thumbnail |
| **Localization** | Format tanggal Indonesia (DD MMMM YYYY) |
| **Keamanan** | HTTPS (asumsi deploy); tidak ada data pribadi di URL |

---

## 9. User Flow Utama (Alur Demo)

### 9.1 🆕 Alur Submission (BARU)
[Beranda]
↓ Tap "Ajukan Surat Baru"
[Pilih Layanan]
↓ Pilih "Surat Pindah"
[Wizard 1/4: Data Diri]
↓ Autofill dari NIK → Lanjutkan
[Wizard 2/4: Detail Permohonan]
↓ Pilih desa tujuan → ⚠️ Warning muncul → Isi alasan, tanggal → Lanjutkan
[Wizard 3/4: Upload Berkas]
↓ Upload KTP, KK, Surat RT/RW, Surat Pernyataan → Lanjutkan
[Wizard 4/4: Review & Konfirmasi]
↓ Centang pernyataan → Kirim Pengajuan
[Sukses]
↓ Dapat nomor LD-20250115-0042 → Tap "Lacak Pengajuan Ini"
[Hasil Pelacakan]

text

### 9.2 Alur Tracking (existing)
[Input Nomor Pengajuan / NIK]
↓
[Hasil Pelacakan]
├── Kartu Ringkasan
├── Stepper 5 Tahap
│ ├── Tahap 1: ✅ Diajukan
│ ├── Tahap 2: ✅ Diverifikasi Desa
│ ├── Tahap 3: ⏳ Diproses Kecamatan
│ ├── Tahap 4: ⚪ Diterima Desa Tujuan
│ └── Tahap 5: ⚪ Selesai
↓
[Tap Tahap → Detail Sheet]
↓
[Notifikasi WA / Bantuan]

text

### 9.3 Alur Petugas
[Login Admin]
↓
[Dashboard: Daftar Pengajuan]
↓
[Pilih Pengajuan]
├── Lihat badge integrasi desa tujuan
│ └── ⚠️ Belum Terhubung
↓
[Klik "Teruskan ke Kecamatan"]
↓
[Modal Konfirmasi + Peringatan Integrasi]
↓
[Konfirmasi → Status Update]
↓
[Toast: "Notifikasi WA terkirim ke warga"]
↓
[Log Aktivitas Terupdate]

text

### 9.4 🆕 Skenario Demo untuk Expo (5–7 menit)

**Skenario A — Submission Flow (2–3 menit):**
Warga (pengunjung expo) berperan sebagai Bu Siti. Dari Beranda → tap "Ajukan Surat Baru" → pilih Surat Pindah → wizard 4 langkah → di Step 2, pilih desa tujuan yang **belum terhubung** (untuk menunjukkan fitur peringatan dini) → selesaikan wizard → dapat nomor pengajuan → tap "Lacak".

**Skenario B — Tracking Happy Path (1 menit):**
Lacak nomor yang dibuat di Skenario A → tampilkan stepper → tap tahap detail → tampilkan notifikasi WA.

**Skenario C — Tracking Tertahan (1 menit):**
Lacak nomor lain yang sudah diproses ke desa belum terhubung → tampilkan status ⚠️ Tertahan + banner penjelasan.

**Skenario D — Admin (1 menit):**
Buka dashboard petugas → tunjukkan badge integrasi → tap pengajuan → proses "Teruskan" → modal warning integrasi muncul → konfirmasi → toast "Notifikasi WA terkirim" → log aktivitas terupdate.

> **Kunci expo:** Skenario A + B + C adalah **cerita utuh** dari pengajuan hingga pelacakan. Skenario D menunjukkan *sisi petugas* sebagai bukti kelengkapan sistem.

---

## 10. Information Architecture

### 10.1 🆕 Warga (Mobile PWA)
LacakDesa
├── Beranda
│ ├── [+ Ajukan Surat Baru] ← primary CTA
│ ├── [🔍 Lacak Pengajuan] ← secondary CTA
│ ├── Pengajuan Terakhir (jika ada)
│ └── Layanan Populer (horizontal scroll)
├── Ajukan Surat (Wizard)
│ ├── Step 1/4: Data Diri
│ ├── Step 2/4: Detail Permohonan
│ ├── Step 3/4: Upload Berkas
│ └── Step 4/4: Review & Kirim
├── Sukses (Nomor Pengajuan)
├── Lacak Pengajuan
│ ├── Hasil (Happy / Tertahan)
│ ├── Detail Tahapan (Sheet)
│ └── Notifikasi WA
├── Profil & Riwayat
└── Bantuan
├── FAQ
└── Kontak Admin via WA

text

### 10.2 Petugas (Desktop)
Dashboard Admin LacakDesa
├── Login
├── Daftar Pengajuan
│ ├── Filter & Search
│ └── Detail Pengajuan
│ ├── Info Pemohon
│ ├── Info Desa Tujuan + Status Integrasi
│ ├── Timeline Status
│ └── Tombol Aksi
├── Log Aktivitas
└── Pengaturan

text

---

## 11. UI/UX Requirements

### 11.1 🆕 Design Principles (direvisi)

1. **Hierarchy first** — setiap layar punya **satu hero** yang jelas, bukan semua card sama.
2. **Clarity over cleverness** — status & aksi harus terbaca dalam 3 detik.
3. **Progressive disclosure** — detail muncul saat diminta (expandable, bottom sheet).
4. **Reassurance** — setiap status tertahan disertai penjelasan & langkah berikutnya.
5. **Inclusive by default** — desain untuk lansia & gaptek, bukan untuk designer.
6. **WhatsApp-native** — notifikasi mengikuti format chat yang familiar.
7. 🆕 **Submission-first** — Beranda memprioritaskan "Ajukan Surat Baru" sebagai aksi utama, bukan "Lacak".

### 11.2 🆕 Design System (REVISI)

#### Palette — "Modern Government"
- **Primary:** `#1E40AF` (deep indigo-blue, lebih kaya dari generic MD blue)
- **Primary hover:** `#1E3A8A`
- **Accent:** `#F59E0B` (amber — active states, highlight)
- **Success:** `#15803D` (emerald-700)
- **Warning:** `#EA580C` (orange-600)
- **Error:** `#DC2626` (red-600)
- **Surface:** `#FEFEFC` (warm off-white)
- **Elevated:** `#FFFFFF`
- **Border:** `#E5E7EB`
- **Text primary:** `#111827`
- **Text secondary:** `#6B7280`
- **WA bubble:** `#DCF8C6` | **WA header:** `#075E54`

#### Typography
- **Heading:** Plus Jakarta Sans (Indonesian-designed, modern gov feel), weight 600–700
- **Body:** Inter, weight 400–500
- **Tracking number / NIK:** IBM Plex Mono
- **Scale:** 12 / 14 / 16 / 18 / 20 / 24 / 32

#### Elevation (3 level)
- Level 1 (surface): border 1px `#E5E7EB`, no shadow
- Level 2 (card): `0 1px 3px rgba(17,24,39,0.06)`
- Level 3 (floating/sticky): `0 8px 24px rgba(17,24,39,0.10)`

#### Radius
- Card: 16px | Button: 12px | Input: 12px | Pill: 999px | Sheet: 24px top

#### Spacing
- 4px base → 4/8/12/16/24/32/48

#### Icons
- Lucide (outline), 20px/24px, stroke 1.5px

#### 🆕 Micro-interactions
- Step completion: checkmark draw animation (200ms)
- Active step: subtle pulse (1.5s loop)
- Button press: scale 0.98 (100ms)
- Toast: slide-up (250ms)

#### Status Badges (konsisten di semua layar)
- ✅ **Selesai** — `#15803D` green pill
- ⏳ **Diproses** — `#1E40AF` blue pill
- ⚠️ **Tertahan** — `#EA580C` orange pill
- ⚪ **Menunggu** — `#9CA3AF` gray pill

### 11.3 🆕 Layar Wajib (REVISI — dari 11 menjadi 19 layar)

#### Mobile — Submission Flow (7 layar)
- [ ] 1. Beranda
- [ ] 2. Pilih Layanan
- [ ] 3. Wizard 1/4 — Data Diri
- [ ] 4. Wizard 2/4 — Detail Permohonan
- [ ] 5. Wizard 3/4 — Upload Berkas
- [ ] 6. Wizard 4/4 — Review & Konfirmasi
- [ ] 7. Sukses

#### Mobile — Tracking & Support (6 layar)
- [ ] 8. Hasil Pelacakan (Happy Path)
- [ ] 9. Hasil Pelacakan (Tertahan)
- [ ] 10. Detail Tahapan (Bottom Sheet)
- [ ] 11. Notifikasi WA Preview
- [ ] 12. Bantuan & FAQ
- [ ] 13. Profil & Riwayat

#### Desktop — Admin (6 layar)
- [ ] A. Login Admin
- [ ] B. Dashboard Daftar Pengajuan
- [ ] C. Dashboard Empty State
- [ ] D. Detail Pengajuan
- [ ] E. Modal Peringatan Integrasi
- [ ] F. Log Aktivitas

**Total: 19 layar** (13 mobile + 6 desktop)

### 11.4 🆕 Referensi Visual (untuk presentasi)
- **Singpass (Singapore)** — trust + modern gov
- **Halodoc** — card-based friendly untuk konteks Indonesia
- **Traveloka booking flow** — pola wizard familiar untuk warga
- **Gov.uk** — clarity & plain language
- **Linear** — modern minimal untuk sisi admin

---

## 12. Data Model (Simulasi)

Prototipe menggunakan **data dummy** di localStorage atau JSON statis.

### 12.1 Entity: `Pengajuan`
```json
{
  "nomorPengajuan": "LD-20250115-0042",
  "jenisSurat": "Surat Pindah",
  "nik": "1802••••••••1234",
  "namaPemohon": "Siti Aminah",
  "desaAsal": "Desa Karang Pucung",
  "desaTujuan": "Desa Sabah Balau",
  "desaTujuanTerhubung": false,
  "tanggalPengajuan": "2025-01-15T08:30:00+07:00",
  "statusTerkini": "diproses_kecamatan",
  "estimasiSelesai": "2025-01-17",
  "tahapan": [
    { "id": 1, "nama": "Diajukan di Desa Asal", "status": "selesai", "timestamp": "2025-01-15T08:30:00+07:00" },
    { "id": 2, "nama": "Diverifikasi Desa Asal", "status": "selesai", "timestamp": "2025-01-15T14:00:00+07:00", "petugas": "Andi" },
    { "id": 3, "nama": "Diproses Kecamatan", "status": "berjalan", "estimasi": "1 hari kerja" },
    { "id": 4, "nama": "Diterima Desa Tujuan", "status": "tertahan", "catatan": "Desa tujuan belum terhubung Dukcapil" },
    { "id": 5, "nama": "Selesai", "status": "belum" }
  ]
}
🆕 12.2 Entity: DraftPengajuan (untuk wizard state)
json
{
  "id": "draft-001",
  "jenisLayanan": "surat_pindah",
  "stepSelesai": 2,
  "dataDiri": { "nik": "1802...", "nama": "Siti Aminah" },
  "detailPermohonan": { "desaTujuan": "D-1802-001", "alasan": "keluarga", "tanggal": "2025-02-20" },
  "berkas": [
    { "jenis": "ktp", "filename": "ktp.jpg", "size": 1200000, "uploaded": true },
    { "jenis": "kk", "filename": "kk.jpg", "size": 2100000, "uploaded": true },
    { "jenis": "surat_rt_rw", "uploaded": false }
  ],
  "lastSavedAt": "2025-01-15T08:25:00+07:00"
}
12.3 Entity: Desa
json
{
  "idDesa": "D-1802-001",
  "nama": "Desa Sabah Balau",
  "kecamatan": "Tanjung Bintang",
  "kabupaten": "Lampung Selatan",
  "terhubungDukcapil": false
}
12.4 Entity: NotifikasiWA
json
{
  "id": "N-001",
  "idPengajuan": "LD-20250115-0042",
  "nomorTujuan": "62812••••1234",
  "pesan": "...",
  "terkirimPada": "2025-01-15T14:01:00+07:00",
  "dibaca": true
}
13. Strategi Simulasi Integrasi
Aspek	Cara Simulasi
Status update	Tombol admin mengubah state JSON di localStorage; halaman warga membaca state yang sama
Notifikasi WA	Preview di halaman "Notifikasi" + toast sukses
OTP NIK	Modal input 6 digit, kode 123456 diterima
Integrasi Dukcapil	Flag terhubungDukcapil di data desa
🆕 Autofill NIK	Data dummy di-hardcode, form terisi otomatis saat Step 1
🆕 Upload berkas	File object di localStorage, preview via URL.createObjectURL (jika web), atau placeholder thumbnail (jika Figma)
🆕 Draft wizard	State disimpan di localStorage setiap step; bisa dilanjutkan
Multi-user	Satu akun admin hardcoded; demo bergantian
Alternatif Tools
Figma (Prototype + Variables) untuk fidelity tinggi

Framer / HTML+CSS+JS statis untuk interaktivitas state management yang lebih realistis (terutama wizard & upload)

Rekomendasi: Figma untuk visual + Framer untuk demo stateful jika waktu memungkinkan.

14. Metrik Keberhasilan
14.1 🆕 Metrik UX — Submission
Wizard Completion Rate — % partisipan yang menyelesaikan wizard dari Step 1 sampai Sukses

Time on Wizard — rata-rata waktu menyelesaikan wizard

Drop-off Point — step mana paling banyak ditinggalkan

Error Rate Upload — jumlah error upload (format/size)

Comprehension Test — % partisipan paham peringatan "Desa belum terhubung"

14.2 Metrik UX — Tracking
Task Success Rate — % partisipan berhasil menemukan status pengajuan

Time on Task — rata-rata waktu menemukan status

Error Rate — jumlah kesalahan input/interpretasi

SUS Score — ≥ 75 (good)

Comprehension Test — % paham arti status "⚠️ Tertahan"

14.3 Metrik Demo Expo
Jumlah pengunjung yang mencoba prototype

Feedback kualitatif (form singkat / sticky notes)

14.4 Metrik Dampak (naratif untuk presentasi)
🆕 Estimasi pengurangan waktu pengajuan: dari 20–30 menit → ≤ 5 menit

🆕 Estimasi pengurangan bolak-balik akibat berkas kurang: dari 1–2x → 0x

Estimasi pengurangan kunjungan fisik untuk cek status: dari 2–3x → 0x

15. 🆕 Timeline & Milestone (REVISI)
Minggu	Aktivitas	Deliverable
1	Riset: wawancara 5 partisipan (warga + petugas), observasi alur pengajuan manual, kompilasi temuan	Research report, persona, journey map as-is
2	Define: problem statement final, HMW, feature prioritization (MoSCoW), IA, user flow submission + tracking	PRD v2, IA, user flow
3	Design: wireframe → high-fidelity (19 layar), design system, prototype interaktif (2 alur: submission + tracking)	Figma prototype v1
4	Test: usability testing 5 partisipan (2 iterasi), perbaikan desain	Test report, SUS score, prototype v2
5	Finalisasi: laporan akhir, slide, latihan demo, poster expo, video backup	Laporan, slide, poster, video
Expo	Demo & presentasi (4 skenario)	—
Catatan: Timeline v2 lebih ketat karena 19 layar (vs 11 di v1). Jika waktu terbatas, prioritaskan:

Submission flow (7 layar) — pembeda utama

Tracking happy + tertahan (2 layar)

Admin dashboard + detail (2 layar)
Sisanya bisa "coming soon" di UI.

16. Risiko & Asumsi
Risiko	Dampak	Mitigasi
🆕 19 layar terlalu banyak untuk waktu 5 minggu	Iterasi kurang	Prioritaskan alur submission + tracking; fitur sekunder bisa placeholder
Sulit mendapat responden petugas desa	Validasi kurang	Gunakan studi kasus sekunder + wawancara warga yang pernah mengurus surat
🆕 Upload berkas tidak bisa disimulasikan penuh di Figma	Demo terbatas	Siapkan 2 prototype: Figma (visual) + HTML/JS (upload stateful) + video backup
Data dummy kurang realistis	Kredibilitas turun	Gunakan data dari kasus nyata (Pak Kades, alur surat pindah regulasi)
🆕 Juri mempertanyakan "kenapa wizard 4 langkah, bukan 1 halaman?"	Konsep dianggap over-engineered	Tekankan prinsip progressive disclosure & reassurance untuk pengguna lansia; wizard mengurangi cognitive load
Juri mempertanyakan "kenapa tidak integrasi nyata"	Konsep dianggap naif	Tekankan scope tugas adalah UI/UX, bukan backend; desain ini mengakui keterbatasan integrasi
Asumsi
Pengguna memiliki smartphone & WhatsApp

Petugas desa memiliki akses desktop/laptop

Surat Pindah adalah alur paling representatif untuk menunjukkan masalah integrasi

🆕 Autofill NIK diasumsikan tersedia via integrasi Dukcapil (di produksi); di prototipe disimulasikan

17. 🆕 Traceability Matrix (REVISI)
Masalah	Kebutuhan	Fitur	Layar
🆕 Warga harus datang ke kantor desa	Pengajuan dari rumah	Wizard 4 langkah	1, 2, 3, 4, 5, 6
🆕 Berkas kurang baru diketahui setelah datang	Checklist & upload di awal	Upload dengan validasi	5, 6
🆕 Tidak ada estimasi waktu per layanan	Estimasi jelas	Duration badge di kartu layanan	1, 2, 7
Warga tidak tahu status	Visibilitas progres	Stepper multi-tahap	8, 9, 10
Gagal karena desa belum terhubung	Peringatan dini	Warning di wizard Step 2 + status ⚠️ warga + modal admin	4, 9, E
Bolak-balik ke kantor	Notifikasi proaktif	Simulasi WA	11
Lupa nomor pengajuan	Alternatif pencarian	Pelacakan via NIK + OTP	8
Berkas kurang setelah submit	Aksi kontekstual	Tombol unggah berkas	9
Petugas kesulitan kelola	Dashboard terpusat	Admin dashboard + log	B, D, F
18. Appendix
18.1 Referensi
Kasus aplikasi "Pak Kades" (Lampung Selatan) — kegagalan integrasi surat pindah

Riset Desa Kelau, Lampung Selatan — fragmentasi sistem informasi

Program Smart Village Provinsi Lampung (Dinas PMDT)

Data: 2.446 desa di 13 kabupaten Lampung

Regulasi: SKPWNI (Surat Keterangan Pindah Warga Negara Indonesia)

WCAG 2.1 Level AA

System Usability Scale (SUS)

🆕 Design references: Singpass, Halodoc, Traveloka booking flow, Gov.uk, Linear

18.2 Istilah
SKPWNI — Surat Keterangan Pindah Warga Negara Indonesia

Dukcapil — Dinas Kependudukan dan Pencatatan Sipil

OpenSID — Sistem Informasi Desa open-source

SUS — System Usability Scale

PWA — Progressive Web App

🆕 Wizard — Alur pengajuan bertahap (4 langkah) untuk mengurangi cognitive load

18.3 Open Questions
Apakah perlu persona petugas kecamatan untuk kelengkapan?

Apakah fitur "simpan draf" (US-S9) layak masuk MVP atau nice-to-have?

Format nomor pengajuan final — LD-YYYYMMDD-XXXX atau lain?

🆕 Apakah wizard 4 langkah bisa disederhanakan jadi 3 langkah untuk layanan non-pindah?

🆕 Bagaimana menangani multi-berkas per jenis (mis. KK dengan 3 halaman)?

18.4 Changelog
Versi	Tanggal	Perubahan
v1.0	[tanggal]	Draft awal — tracking-only
🆕 v2.0	[tanggal]	Scope diperluas ke full-service (submission + tracking). Design system direvisi (palette, typography, elevation). Layar wajib 11 → 19. User stories +11. FRs +6. Timeline disesuaikan. Traceability matrix diperluas.