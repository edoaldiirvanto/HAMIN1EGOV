# INCIDENT RESPONSE PLAYBOOK

1. **Akses Tidak Sah / Kebocoran Data:** Cabut session secret, isolasi akun terkait, periksa `audit_logs`, laporkan ke pimpinan instansi dalam ≤ 24 jam.
2. **Database / Application Downtime:** Cek `/api/v1/health`, lakukan rollback Vercel / container, pulihkan dari backup PostgreSQL terbaru sesuai `BACKUP_RESTORE_GUIDE.md`.
3. **Upload File Berbahaya:** Tolak otomatis via `validateFileSignature()`, karantina storage key, dan blokir akun pengunggah jika terindikasi penyalahgunaan.
