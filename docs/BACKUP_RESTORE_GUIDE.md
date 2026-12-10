# BACKUP & RESTORE GUIDE — POSTGRESQL

## 1. Kebijakan Backup
- **Jadwal:** Harian (02.00 WIB) menggunakan `pg_dump --format=custom --no-owner`.
- **Enkripsi:** File dump dienkripsi sebelum diunggah ke private object storage.
- **Retensi:** 30 hari harian, 12 bulan bulanan.

## 2. Prosedur Restore (Staging Validation)
```bash
pg_restore --clean --if-exists --dbname="$STAGING_DATABASE_URL" backup_file.dump
```
Setelah restore, validasikan jumlah baris pada tabel `regions`, `districts`, `villages`, `applications`, dan `audit_logs`.

## 3. Status Uji Restore
- Belum dijalankan terhadap instance PostgreSQL staging karena kredensial/server PostgreSQL Pemda belum tersedia di environment ini.
