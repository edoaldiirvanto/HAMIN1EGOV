import { describe, it, expect } from 'vitest';
import {
  addApplicationFeedback,
  canForwardApplication,
  getCitizenVisibleFeedback,
  recordVillageHeadApproval,
  validateDocumentItem,
} from '../admin-workflow';

describe('Phase 2.1 Document Validation, Feedback & Approval', () => {
  it('blocks forwarding until all required documents are VALID', () => {
    const appId = 'app-test-21';
    validateDocumentItem(appId, 'ktp', 1, 'VALID', 'usr-op-a');
    validateDocumentItem(appId, 'kk', 1, 'REVISION_REQUIRED', 'usr-op-a', 'Foto buram');

    const check1 = canForwardApplication(appId, ['ktp', 'kk']);
    expect(check1.allowed).toBe(false);
    expect(check1.missingOrInvalid).toEqual(['kk']);

    // Citizen uploads version 2 -> operator validates as VALID
    validateDocumentItem(appId, 'kk', 2, 'VALID', 'usr-op-a');
    const check2 = canForwardApplication(appId, ['ktp', 'kk']);
    expect(check2.allowed).toBe(true);
  });

  it('separates internal officer notes from citizen-visible feedback', () => {
    const appId = 'app-test-fb';
    addApplicationFeedback(
      appId,
      'KTP',
      'Foto buram',
      'Unggah ulang foto KTP yang jelas',
      'usr-op-a',
      false
    );
    addApplicationFeedback(
      appId,
      'Internal',
      'Catatan internal',
      'Perlu cek fisik ke RT',
      'usr-op-a',
      true
    );

    const visible = getCitizenVisibleFeedback(appId);
    expect(visible.length).toBe(1);
    expect(visible[0].reason).toBe('Foto buram');
  });

  it('enforces VILLAGE_HEAD approval authority and blocks double-approval', () => {
    const appId = 'app-test-apr';

    // Operator cannot approve
    const opAttempt = recordVillageHeadApproval(
      appId,
      'usr-op-a',
      'VILLAGE_OPERATOR',
      'SETUJUI',
      'Mencoba menyetujui'
    );
    expect(opAttempt.ok).toBe(false);

    // Village Head approves
    const kadesAttempt = recordVillageHeadApproval(
      appId,
      'usr-kades-a',
      'VILLAGE_HEAD',
      'SETUJUI',
      'Disetujui Kepala Desa'
    );
    expect(kadesAttempt.ok).toBe(true);

    // Double approval blocked
    const secondAttempt = recordVillageHeadApproval(
      appId,
      'usr-kades-a',
      'VILLAGE_HEAD',
      'SETUJUI',
      'Approve kedua'
    );
    expect(secondAttempt.ok).toBe(false);
  });
});
