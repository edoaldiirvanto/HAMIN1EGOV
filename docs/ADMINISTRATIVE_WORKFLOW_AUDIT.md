# ADMINISTRATIVE WORKFLOW AUDIT — PHASE 2.1

- **Sudah Berfungsi:** Pengajuan 4 langkah warga, tracking nomor `LD-YYYYMMDD-XXXX`, RBAC & isolasi wilayah (`rbac.ts`), workflow 10 status (`workflow.ts`), dan validasi signature file (`documents.ts`).
- **Gap yang Ditangani di Phase 2.1:**
  1. Validasi per dokumen (`PENDING_REVIEW`, `VALID`, `INVALID`, `REVISION_REQUIRED`) dengan pemblokiran penerusan jika dokumen wajib belum `VALID`.
  2. Pemisahan catatan internal petugas (`isInternal: true`) dari feedback revisi yang dapat dilihat masyarakat (`isInternal: false`).
  3. Mekanisme persetujuan khusus `VILLAGE_HEAD` (`SETUJUI`, `TOLAK`, `KEMBALIKAN`) dengan proteksi double-approval.
