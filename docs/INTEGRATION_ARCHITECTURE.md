# ENTERPRISE INTEGRATION ARCHITECTURE

- Menggunakan pola **Adapter Layer** (`src/server/integrations.ts`) agar business logic tidak terikat langsung pada API eksternal.
- Mendukung toggle `enabled`, `isMock`, `timeoutMs`, `maxRetries`, dan `checkAndRecordIdempotency()` untuk mencegah duplikasi transaksi.
