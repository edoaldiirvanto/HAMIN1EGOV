# API DASHBOARD DOCUMENTATION

- `GET /api/v1/analytics?districtId=&villageId=&serviceSlug=&status=` — Mengembalikan KPI, statistik wilayah, dan distribusi layanan sesuai scope role (`PEMDA_ADMIN`, `DISTRICT_ADMIN`, `VILLAGE_*`).
- `GET /api/v1/reports/export?format=csv|json` — Mengekspor data permohonan sesuai scope wilayah tanpa NIK plaintext dan mencatat aktivitas ekspor ke `audit_logs`.
