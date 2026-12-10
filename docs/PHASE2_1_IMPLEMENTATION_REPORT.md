# PHASE 2.1 IMPLEMENTATION REPORT

1. **Document Validation & Versioning (`src/server/admin-workflow.ts`):** Status per dokumen (`PENDING_REVIEW`, `VALID`, `INVALID`, `REVISION_REQUIRED`) dengan pemblokiran penerusan jika dokumen wajib belum `VALID`.
2. **Feedback & Catatan Internal:** Pemisahan `isInternal: true` (khusus petugas) dari feedback revisi masyarakat (`getCitizenVisibleFeedback`).
3. **Approval Kepala Desa (`VILLAGE_HEAD`):** Keputusan `SETUJUI`, `TOLAK`, `KEMBALIKAN` dengan proteksi double-approval dan penolakan otomatis bagi `VILLAGE_OPERATOR`.
4. **API Endpoints:** `POST /api/v1/applications/[id]/documents/[docId]/validate`, `POST /api/v1/applications/[id]/feedback`, dan `POST /api/v1/applications/[id]/approve`.
