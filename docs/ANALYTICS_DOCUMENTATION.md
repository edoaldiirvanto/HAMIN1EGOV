# ANALYTICS & SLA DOCUMENTATION

- **Indikator SLA (`computeSlaIndicator`):**
  - `COMPLETED`: Permohonan berstatus `selesai`.
  - `OVERDUE`: Waktu berjalan > `targetHours`.
  - `APPROACHING_LIMIT`: Waktu berjalan ≥ 75% dari `targetHours`.
  - `NORMAL`: Di bawah 75% `targetHours`.
- **Target Operasional Internal (`INTERNAL_SLA_CONFIGS`):** `surat_domisili` (24j), `surat_kematian` (24j), `sktm` (48j), `surat_usaha` (48j), `surat_kelahiran` (48j), `surat_pindah` (72j). Seluruhnya dapat disesuaikan oleh administrator Pemda.
