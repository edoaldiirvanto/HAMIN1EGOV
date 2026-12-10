# API WORKFLOW — `/api/v1`

- `POST /api/v1/applications` — Membuat pengajuan baru dengan nomor `LD-YYYYMMDD-XXXX`.
- `PATCH /api/v1/applications/:id/status` — Memvalidasi transisi status & kewenangan role via `validateWorkflowTransition`, lalu mencatat `status_history` dan `audit_logs`.
- `GET /api/v1/applications/:id/history` — Mengembalikan riwayat status sesuai scope wilayah.
