# PRESENTASI E-SURAT DESA — PELAYANAN ADMINISTRASI DESA DIGITAL

1. **Cover:** E-SURAT DESA — Pelayanan Administrasi Desa Digital (Provinsi Lampung).
2. **Latar Belakang:** Fragmentasi sistem desa & proses manual yang memakan waktu.
3. **Permasalahan:** Warga bolak-balik karena berkas kurang & tidak ada visibilitas status.
4. **Tujuan:** Pengajuan online dari rumah & pelacakan transparan 5 tahap.
5. **Solusi:** Platform Mobile-First PWA (Warga) + Dashboard Admin (Desa, Kecamatan, Pemda).
6. **Gambaran Umum Sistem:** 6 layanan utama + peringatan dini integrasi Dukcapil.
7. **Arsitektur Sistem:** Hybrid (Next.js Vercel + `/api/v1/*` + PostgreSQL Prisma + Private S3).
8. **Teknologi:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Prisma, Vitest.
9. **Aktor & Hak Akses:** 8 Role RBAC dengan isolasi wilayah ketat.
10. **Fitur Masyarakat:** Landing page, `/daftar` (OTP `123456`), `/masuk`, Wizard 4 langkah, `/lacak`.
11. **Fitur Admin Desa:** Manajemen permohonan, validasi dokumen, data masyarakat, layanan, petugas.
12. **Fitur Kecamatan (All-in-One):** `/kecamatan` untuk penerimaan & pemrosesan SKPWNI.
13. **Fitur Desa Tujuan:** `DESTINATION_VILLAGE_OPERATOR` untuk konfirmasi penerimaan & penyelesaian.
14. **Alur Pengajuan Surat:** 4 langkah wizard (kosong-by-default + opsional Isi dari Profil).
15. **Alur Surat Pindah (SKPWNI):** 5 tahap end-to-end dengan satu nomor pelacakan.
16. **Sinkronisasi Data:** Single source of truth & audit trail.
17. **Keamanan & Privasi:** `scrypt`, signed HTTP-only cookie, PII redaction, magic-bytes upload.
18. **Desain Antarmuka:** Modern Government × Human-Centered Design (Desktop, Tablet, Mobile).
19. **Database & Relasi:** 19 tabel relasional PostgreSQL (`provinces > regions > districts > villages`).
20. **Pengujian Sistem:** 36/36 automated tests passed, lint 0 errors, build 0 errors.
21. **Hasil Implementasi:** Siap untuk demonstrasi & pilot terkendali.
22. **Keterbatasan:** Menunggu kredensial PostgreSQL, S3, dan WhatsApp Cloud API Pemda.
23. **Kesimpulan:** Fondasi aman, transparan, dan siap uji coba terbatas.
24. **Penutup:** Terima kasih & sesi tanya jawab.
