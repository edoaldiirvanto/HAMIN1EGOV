# SYSTEM ARCHITECTURE — LACAKDESA PEMDA EDITION

## 1. Arsitektur Hybrid
- **Frontend (Vercel):** Next.js 16 App Router (Mobile-First PWA Warga + Desktop Admin Petugas).
- **Backend API (`/api/v1/*`):** Modular Monolith (`src/server/`) dengan validasi input, autentikasi server-side, RBAC, dan isolasi wilayah (`Pemda > Kecamatan > Desa`).
- **Database (PostgreSQL):** 18 tabel relasional dikelola melalui Prisma ORM (`prisma/schema.prisma`) dengan UUID primary key, foreign keys, dan `TIMESTAMPTZ`.
- **Object Storage (Private S3-Compatible):** Penyimpanan dokumen warga dengan signed URL berbatas waktu dan metadata tersimpan di tabel `documents` & `document_versions`.
- **Observability:** Structured JSON logging tanpa data sensitif, serta endpoint `/api/v1/health` untuk memantau status API dan database.
