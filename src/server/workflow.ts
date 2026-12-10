import { RoleCode, hasPermission } from './rbac';

export type WorkflowStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_VERIFICATION'
  | 'REVISION_REQUIRED'
  | 'RESUBMITTED'
  | 'PENDING_APPROVAL'
  | 'IN_PROCESS'
  | 'REJECTED'
  | 'COMPLETED'
  | 'CANCELLED';

export type ServiceCode =
  | 'surat_pindah'
  | 'surat_domisili'
  | 'sktm'
  | 'surat_usaha'
  | 'surat_kelahiran'
  | 'surat_kematian';

export const ALLOWED_TRANSITIONS: Record<WorkflowStatus, WorkflowStatus[]> = {
  DRAFT: ['SUBMITTED', 'CANCELLED'],
  SUBMITTED: ['UNDER_VERIFICATION', 'CANCELLED'],
  UNDER_VERIFICATION: ['REVISION_REQUIRED', 'PENDING_APPROVAL', 'REJECTED'],
  REVISION_REQUIRED: ['RESUBMITTED', 'CANCELLED'],
  RESUBMITTED: ['UNDER_VERIFICATION'],
  PENDING_APPROVAL: ['IN_PROCESS', 'COMPLETED', 'REJECTED'],
  IN_PROCESS: ['COMPLETED', 'REVISION_REQUIRED'],
  REJECTED: [],
  COMPLETED: [],
  CANCELLED: [],
};

export interface TransitionInput {
  serviceSlug: ServiceCode;
  fromStatus: WorkflowStatus;
  toStatus: WorkflowStatus;
  actorRole: RoleCode;
  reason?: string;
  revisionInstructions?: string;
}

export interface TransitionResult {
  allowed: boolean;
  error?: string;
}

export function validateWorkflowTransition(input: TransitionInput): TransitionResult {
  const { fromStatus, toStatus, actorRole, reason, revisionInstructions } = input;

  const nextAllowed = ALLOWED_TRANSITIONS[fromStatus] ?? [];
  if (!nextAllowed.includes(toStatus)) {
    return {
      allowed: false,
      error: `Transisi status dari ${fromStatus} ke ${toStatus} tidak diizinkan.`,
    };
  }

  // Citizen can only submit draft, resubmit revision, or cancel own application
  if (actorRole === 'CITIZEN') {
    if (
      (fromStatus === 'DRAFT' && toStatus === 'SUBMITTED') ||
      (fromStatus === 'REVISION_REQUIRED' && toStatus === 'RESUBMITTED') ||
      toStatus === 'CANCELLED'
    ) {
      return { allowed: true };
    }
    return {
      allowed: false,
      error: 'Masyarakat tidak memiliki kewenangan mengubah status verifikasi.',
    };
  }

  // Revision requires instructions
  if (toStatus === 'REVISION_REQUIRED') {
    if (!hasPermission(actorRole, 'application.request_revision')) {
      return { allowed: false, error: 'Role tidak memiliki izin meminta revisi.' };
    }
    if (!revisionInstructions?.trim()) {
      return { allowed: false, error: 'Instruksi revisi wajib diisi.' };
    }
  }

  // Rejection requires reason
  if (toStatus === 'REJECTED') {
    if (!hasPermission(actorRole, 'application.reject') && !hasPermission(actorRole, 'application.update_status')) {
      return { allowed: false, error: 'Role tidak memiliki izin menolak permohonan.' };
    }
    if (!reason?.trim()) {
      return { allowed: false, error: 'Alasan penolakan wajib diisi.' };
    }
  }

  // Approval / Completion from PENDING_APPROVAL requires approval authority
  if (fromStatus === 'PENDING_APPROVAL' && (toStatus === 'IN_PROCESS' || toStatus === 'COMPLETED')) {
    if (!hasPermission(actorRole, 'application.approve')) {
      return {
        allowed: false,
        error: `Role ${actorRole} tidak memiliki kewenangan menyetujui permohonan.`,
      };
    }
  }

  return { allowed: true };
}
