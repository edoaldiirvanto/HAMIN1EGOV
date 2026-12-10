# PHASE 1 RISK REGISTER

| ID | Risiko | Dampak | Probabilitas | Mitigasi |
| :--- | :--- | :--- | :--- | :--- |
| **R-01** | Kebocoran data lintas desa/kecamatan (IDOR/BOLA) | Tinggi | Sedang | Wajibkan pemeriksaan `assertRegionScope()` dan `requirePermission()` di setiap endpoint `/api/v1/*` serta uji otomatis cross-village & cross-district. |
| **R-02** | Belum tersedianya instance PostgreSQL & S3 eksternal di environment lokal | Sedang | Tinggi | Sediakan `prisma/schema.prisma`, migration SQL, dan repository layer dengan fallback/mock adapter untuk unit test, serta dokumentasikan kebutuhan kredensial di `DEPLOYMENT_GUIDE.md`. |
| **R-03** | Paparan NIK plaintext di log atau response API | Tinggi | Rendah | Terapkan masking NIK pada response API dan larangan mencatat NIK di `audit_logs` maupun console logs. |
| **R-04** | Brute-force pada endpoint login `/api/v1/auth/login` | Sedang | Sedang | Implementasikan rate limiting pada endpoint login. |
