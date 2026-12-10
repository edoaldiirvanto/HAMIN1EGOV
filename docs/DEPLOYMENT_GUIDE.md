# DEPLOYMENT GUIDE — LACAKDESA PEMDA EDITION

## 1. Pemisahan Environment
- **Development:** Lokal (`npm run dev`), menggunakan adapter sintetis atau PostgreSQL lokal.
- **Staging:** Vercel Preview / Container Staging + PostgreSQL Staging + Private S3 Staging.
- **Production:** Vercel Production (`main`) + PostgreSQL Production + Private S3 Production.

## 2. Environment Variables yang Dibutuhkan dari Pemda
- `DATABASE_URL` — Connection string PostgreSQL.
- `SESSION_SECRET` — Secret 32+ byte untuk penandatanganan session token.
- `NIK_HMAC_SECRET` — Secret key untuk HMAC-SHA256 NIK.
- `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` — Private object storage.

## 3. Rollback
Gunakan fitur **Instant Rollback** di Vercel Dashboard atau `git revert <commit-hash>` pada branch `main` (tanpa `git push --force`).
