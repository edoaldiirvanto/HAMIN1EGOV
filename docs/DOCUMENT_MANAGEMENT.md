# DOCUMENT MANAGEMENT — E-SURAT DESA

- **Validasi Upload:** Ekstensi & MIME (`JPG`, `PNG`, `PDF`), maks 5 MB, serta pemeriksaan magic-bytes (`validateFileSignature`).
- **Integritas & Privasi:** Checksum `SHA-256`, signed URL berbatas waktu (`createSignedDocumentUrl`), dan metadata surat keluaran (`certifiedElectronicSignature: false` karena belum terintegrasi TTE tersertifikasi).
