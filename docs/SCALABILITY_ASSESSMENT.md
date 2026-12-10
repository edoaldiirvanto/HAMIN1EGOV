# SCALABILITY & MULTI-REGION ASSESSMENT

- **Struktur Wilayah:** `Province` → `Region` → `District` → `Village` pada `prisma/schema.prisma` mendukung ekspansi multi-provinsi tanpa mengubah struktur inti.
- **Rekomendasi Bertahap:** Pertahankan Modular Monolith selama beban pilot; aktifkan connection pooling PostgreSQL (PgBouncer) dan queue worker eksternal saat volume permohonan lintas kabupaten meningkat.
