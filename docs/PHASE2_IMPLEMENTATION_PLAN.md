# PHASE 2 IMPLEMENTATION PLAN

1. Controlled Rebranding UI & metadata menjadi **E-SURAT DESA**.
2. Workflow Engine (`src/server/workflow.ts`) dengan 10 status internal & validasi kewenangan pejabat.
3. Document Management (`src/server/documents.ts`) dengan magic-bytes validation, SHA-256, signed URL, dan metadata surat keluaran.
4. Internal Notification Module (`src/server/notifications.ts`).
5. Automated Tests (`src/server/__tests__/phase2-workflow.test.ts`).
