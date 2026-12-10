# ARCHITECTURE GAP ANALYSIS — MVP TO PEMDA EDITION

| Area | Kondisi Saat Ini (MVP v2.0) | Target Phase 1 (Pemda Edition) | Gap & Tindakan |
| :--- | :--- | :--- | :--- |
| **Database** | `localStorage` browser | PostgreSQL dengan 18 tabel relasional (`regions > districts > villages`, RBAC, audit) | Buat `prisma/schema.prisma`, migration SQL, dan synthetic seed data. |
| **Backend API** | Tidak ada (logic di `store.tsx`) | Versioned REST API `/api/v1/*` dengan validasi & centralized error handling | Implementasikan `/api/v1/*` menggunakan Next.js Route Handlers (Modular Monolith) yang siap diekstrak ke NestJS jika diperlukan. |
| **Authentication** | Hardcoded demo credentials di client | Server-side session + password hashing (Argon2id / scrypt) + rate limiting | Bangun modul `auth` server-side dengan signed HTTP-only cookie / JWT. |
| **Authorization (RBAC)** | Tidak ada | 7 Role (`SUPER_ADMIN` s.d. `CITIZEN`), 14 granular permissions, isolasi wilayah | Bangun RBAC guard + scope wilayah (`regionId`, `districtId`, `villageId`, `citizenId`). |
| **Storage Dokumen** | Object URL sementara di browser | Private S3-compatible object storage + signed URL + metadata di PostgreSQL | Siapkan abstraksi storage & metadata tabel `documents` + `document_versions`. |
| **Audit & Integritas** | Log di `localStorage` | Transaksi atomik status + `status_history` + `audit_logs` di PostgreSQL | Pastikan setiap perubahan status menulis ke `status_history` & `audit_logs` dalam 1 transaksi. |
| **CI/CD & Backup** | Manual push ke GitHub → Vercel | GitHub Actions (lint, test, build, security) + prosedur backup/restore PostgreSQL | Tambahkan `.github/workflows/ci.yml` dan `docs/BACKUP_RESTORE_GUIDE.md`. |
