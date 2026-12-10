# DATA PROTECTION ASSESSMENT (UU No. 27/2022 PDP & PP No. 71/2019)

| Kontrol | Status | Keterangan |
| :--- | :--- | :--- |
| Masking NIK di UI & Export | **Sudah Diterapkan** | `nikMasked` pada seluruh response & CSV export. |
| Redaksi PII pada Log | **Sudah Diterapkan** | `redactSensitiveData()` di `src/server/logger.ts`. |
| Enkripsi & HMAC NIK di DB | **Diterapkan Sebagian** | Skema `nik_hmac` & `nik_encrypted` siap; menunggu KMS/DB Pemda. |
| Kebijakan Retensi Arsip Resmi | **Memerlukan Kebijakan Instansi** | Menunggu ketetapan resmi Pemda Provinsi Lampung. |
