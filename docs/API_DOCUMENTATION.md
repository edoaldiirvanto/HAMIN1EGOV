# API DOCUMENTATION — `/api/v1`

Semua endpoint di bawah ini memerlukan autentikasi HTTP-only cookie (`lacakdesa_session`) kecuali `/api/v1/health` dan `/api/v1/auth/login`.

- `GET /api/v1/health` — Cek kesehatan API dan status koneksi database.
- `POST /api/v1/auth/login` — Login dengan `username` & `password` (dilindungi rate limiter 5x/menit).
- `POST /api/v1/auth/logout` — Menghapus session cookie dan mencatat `AUTH_LOGOUT`.
- `GET /api/v1/users/me` — Mengembalikan profil & role pengguna aktif.
- `GET /api/v1/regions` | `GET /api/v1/districts` | `GET /api/v1/villages` — Master wilayah hierarkis.
- `GET /api/v1/applications` — Daftar pengajuan sesuai scope wilayah/pemilik.
- `POST /api/v1/applications` — Membuat pengajuan baru (memerlukan izin `application.create`).
- `GET /api/v1/applications/:id` — Detail pengajuan dengan isolasi wilayah.
- `GET /api/v1/applications/:id/history` — Riwayat perubahan status pengajuan.
- `PATCH /api/v1/applications/:id/status` — Memperbarui status pengajuan + mencatat `status_history` & `audit_logs`.
- `GET /api/v1/dashboard/summary` — Ringkasan jumlah pengajuan sesuai scope wilayah petugas.
