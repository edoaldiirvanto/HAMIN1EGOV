import { describe, it, expect } from 'vitest';
import { validateWorkflowTransition } from '../workflow';
import {
  computeSha256,
  createSignedDocumentUrl,
  generateOutputDocumentMetadata,
  validateFileSignature,
} from '../documents';
import { createInternalNotification } from '../notifications';

describe('Phase 2 Workflow, Document & Notification Engine', () => {
  it('enforces valid workflow transitions and blocks operator approval', () => {
    // Citizen submits draft
    expect(
      validateWorkflowTransition({
        serviceSlug: 'surat_domisili',
        fromStatus: 'DRAFT',
        toStatus: 'SUBMITTED',
        actorRole: 'CITIZEN',
      }).allowed
    ).toBe(true);

    // Operator requests revision without instructions -> denied
    expect(
      validateWorkflowTransition({
        serviceSlug: 'surat_domisili',
        fromStatus: 'UNDER_VERIFICATION',
        toStatus: 'REVISION_REQUIRED',
        actorRole: 'VILLAGE_OPERATOR',
      }).allowed
    ).toBe(false);

    // Operator requests revision with instructions -> allowed
    expect(
      validateWorkflowTransition({
        serviceSlug: 'surat_domisili',
        fromStatus: 'UNDER_VERIFICATION',
        toStatus: 'REVISION_REQUIRED',
        actorRole: 'VILLAGE_OPERATOR',
        revisionInstructions: 'Mohon unggah ulang foto KTP yang lebih jelas.',
      }).allowed
    ).toBe(true);

    // Operator tries to approve PENDING_APPROVAL -> denied
    expect(
      validateWorkflowTransition({
        serviceSlug: 'surat_domisili',
        fromStatus: 'PENDING_APPROVAL',
        toStatus: 'COMPLETED',
        actorRole: 'VILLAGE_OPERATOR',
      }).allowed
    ).toBe(false);

    // Village Head approves PENDING_APPROVAL -> allowed
    expect(
      validateWorkflowTransition({
        serviceSlug: 'surat_domisili',
        fromStatus: 'PENDING_APPROVAL',
        toStatus: 'COMPLETED',
        actorRole: 'VILLAGE_HEAD',
      }).allowed
    ).toBe(true);
  });

  it('validates file magic-bytes signatures, checksum, and signed URLs', () => {
    const pdfBuf = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d]); // %PDF-
    const jpgBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
    const fakeBuf = Buffer.from([0x4d, 0x5a, 0x90, 0x00]); // MZ executable

    expect(validateFileSignature(pdfBuf, 'application/pdf')).toBe(true);
    expect(validateFileSignature(jpgBuf, 'image/jpeg')).toBe(true);
    expect(validateFileSignature(fakeBuf, 'application/pdf')).toBe(false);

    expect(computeSha256(pdfBuf)).toHaveLength(64);
    expect(createSignedDocumentUrl('pilot/ktp.pdf', 300)).toContain(
      '/api/v1/documents/download?'
    );

    const meta = generateOutputDocumentMetadata('LD-20250115-0042', 'Kepala Desa Pilot A');
    expect(meta.documentNumber).toBe('SURAT-LD-20250115-0042');
    expect(meta.certifiedElectronicSignature).toBe(false);
  });

  it('creates internal notification with delivery status', () => {
    const notif = createInternalNotification(
      'usr-cit-01',
      'app-001',
      'APPLICATION_SUBMITTED',
      'Pengajuan Diterima',
      'Pengajuan Anda telah diterima sistem E-SURAT DESA.'
    );
    expect(notif.deliveryStatus).toBe('SENT_INTERNAL');
    expect(notif.event).toBe('APPLICATION_SUBMITTED');
  });
});
