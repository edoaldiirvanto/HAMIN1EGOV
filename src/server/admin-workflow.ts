import { RoleCode, hasPermission } from './rbac';

export type DocumentValidationStatus =
  | 'PENDING_REVIEW'
  | 'VALID'
  | 'INVALID'
  | 'REVISION_REQUIRED';

export interface DocumentValidationRecord {
  documentId: string;
  applicationId: string;
  versionNo: number;
  status: DocumentValidationStatus;
  publicReason?: string;
  internalNote?: string;
  reviewerId: string;
  reviewedAt: string;
}

export interface ApplicationFeedbackRecord {
  id: string;
  applicationId: string;
  target: string;
  reason: string;
  instruction: string;
  actorId: string;
  isInternal: boolean;
  createdAt: string;
}

export type ApprovalDecision = 'SETUJUI' | 'TOLAK' | 'KEMBALIKAN';

export interface ApprovalDecisionRecord {
  id: string;
  applicationId: string;
  approverId: string;
  approverRole: RoleCode;
  decision: ApprovalDecision;
  note: string;
  decidedAt: string;
}

export const DOCUMENT_VALIDATIONS: DocumentValidationRecord[] = [];
export const APPLICATION_FEEDBACKS: ApplicationFeedbackRecord[] = [];
export const APPROVAL_DECISIONS: ApprovalDecisionRecord[] = [];

export function validateDocumentItem(
  applicationId: string,
  documentId: string,
  versionNo: number,
  status: DocumentValidationStatus,
  reviewerId: string,
  publicReason?: string,
  internalNote?: string
): DocumentValidationRecord {
  const existingIdx = DOCUMENT_VALIDATIONS.findIndex(
    (d) => d.applicationId === applicationId && d.documentId === documentId && d.versionNo === versionNo
  );
  const record: DocumentValidationRecord = {
    documentId,
    applicationId,
    versionNo,
    status,
    publicReason,
    internalNote,
    reviewerId,
    reviewedAt: new Date().toISOString(),
  };
  if (existingIdx >= 0) {
    DOCUMENT_VALIDATIONS[existingIdx] = record;
  } else {
    DOCUMENT_VALIDATIONS.unshift(record);
  }
  return record;
}

export function canForwardApplication(
  applicationId: string,
  requiredDocIds: string[]
): { allowed: boolean; missingOrInvalid: string[] } {
  const missingOrInvalid: string[] = [];
  for (const docId of requiredDocIds) {
    const val = DOCUMENT_VALIDATIONS.find(
      (d) => d.applicationId === applicationId && d.documentId === docId && d.status === 'VALID'
    );
    if (!val) {
      missingOrInvalid.push(docId);
    }
  }
  return {
    allowed: missingOrInvalid.length === 0,
    missingOrInvalid,
  };
}

export function addApplicationFeedback(
  applicationId: string,
  target: string,
  reason: string,
  instruction: string,
  actorId: string,
  isInternal: boolean
): ApplicationFeedbackRecord {
  const fb: ApplicationFeedbackRecord = {
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    applicationId,
    target,
    reason,
    instruction,
    actorId,
    isInternal,
    createdAt: new Date().toISOString(),
  };
  APPLICATION_FEEDBACKS.unshift(fb);
  return fb;
}

export function getCitizenVisibleFeedback(applicationId: string): ApplicationFeedbackRecord[] {
  return APPLICATION_FEEDBACKS.filter(
    (f) => f.applicationId === applicationId && !f.isInternal
  );
}

export function recordVillageHeadApproval(
  applicationId: string,
  approverId: string,
  approverRole: RoleCode,
  decision: ApprovalDecision,
  note: string
): { ok: boolean; error?: string; record?: ApprovalDecisionRecord } {
  if (!hasPermission(approverRole, 'application.approve')) {
    return {
      ok: false,
      error: `Role ${approverRole} tidak memiliki kewenangan persetujuan Kepala Desa.`,
    };
  }

  const alreadyApproved = APPROVAL_DECISIONS.some(
    (a) => a.applicationId === applicationId && a.decision === 'SETUJUI'
  );
  if (alreadyApproved && decision === 'SETUJUI') {
    return {
      ok: false,
      error: 'Permohonan ini sudah disetujui sebelumnya (proteksi double-approval).',
    };
  }

  const record: ApprovalDecisionRecord = {
    id: `apr-${Date.now()}`,
    applicationId,
    approverId,
    approverRole,
    decision,
    note,
    decidedAt: new Date().toISOString(),
  };
  APPROVAL_DECISIONS.unshift(record);
  return { ok: true, record };
}
