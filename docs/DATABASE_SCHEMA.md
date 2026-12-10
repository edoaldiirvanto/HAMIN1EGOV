# DATABASE SCHEMA & ERD — LACAKDESA PEMDA EDITION

## 1. Hierarki Wilayah
`regions` (Pemda) → `districts` (Kecamatan) → `villages` (Desa)

## 2. Entitas Utama (18 Tabel)
1. `regions`, `districts`, `villages` — Master wilayah & status koneksi Dukcapil.
2. `users`, `roles`, `permissions`, `role_permissions`, `user_assignments` — Identitas, RBAC granular, dan penugasan wilayah.
3. `citizens` — Data penduduk dengan `nik_hmac` (pencarian) dan `nik_encrypted` (terenkripsi).
4. `service_types`, `applications`, `application_steps`, `status_history`, `approvals` — Inti layanan & jejak status transaksional.
5. `documents`, `document_versions` — Metadata dokumen & versi file pada private object storage.
6. `audit_logs`, `system_settings` — Jejak audit sistem & konfigurasi.
