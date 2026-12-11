import { RoleCode } from './rbac';

export type SkpwniStageStatus =
  | 'SUBMITTED'
  | 'UNDER_VERIFICATION'
  | 'PENDING_DISTRICT_PROCESSING'
  | 'DISTRICT_RECEIVED'
  | 'DISTRICT_PROCESSING'
  | 'PENDING_DESTINATION_VILLAGE'
  | 'DESTINATION_VILLAGE_RECEIVED'
  | 'DESTINATION_VILLAGE_PROCESSING'
  | 'COMPLETED';

const SKPWNI_TRANSITIONS: Record<
  SkpwniStageStatus,
  { next: SkpwniStageStatus[]; allowedRoles: RoleCode[] }
> = {
  SUBMITTED: {
    next: ['UNDER_VERIFICATION'],
    allowedRoles: ['VILLAGE_OPERATOR', 'VILLAGE_SECRETARY', 'SUPER_ADMIN'],
  },
  UNDER_VERIFICATION: {
    next: ['PENDING_DISTRICT_PROCESSING'],
    allowedRoles: ['VILLAGE_HEAD', 'SUPER_ADMIN'],
  },
  PENDING_DISTRICT_PROCESSING: {
    next: ['DISTRICT_RECEIVED'],
    allowedRoles: ['DISTRICT_ADMIN', 'SUPER_ADMIN'],
  },
  DISTRICT_RECEIVED: {
    next: ['DISTRICT_PROCESSING'],
    allowedRoles: ['DISTRICT_ADMIN', 'SUPER_ADMIN'],
  },
  DISTRICT_PROCESSING: {
    next: ['PENDING_DESTINATION_VILLAGE'],
    allowedRoles: ['DISTRICT_ADMIN', 'SUPER_ADMIN'],
  },
  PENDING_DESTINATION_VILLAGE: {
    next: ['DESTINATION_VILLAGE_RECEIVED'],
    allowedRoles: ['DESTINATION_VILLAGE_OPERATOR', 'SUPER_ADMIN'],
  },
  DESTINATION_VILLAGE_RECEIVED: {
    next: ['DESTINATION_VILLAGE_PROCESSING'],
    allowedRoles: ['DESTINATION_VILLAGE_OPERATOR', 'SUPER_ADMIN'],
  },
  DESTINATION_VILLAGE_PROCESSING: {
    next: ['COMPLETED'],
    allowedRoles: ['DESTINATION_VILLAGE_OPERATOR', 'VILLAGE_HEAD', 'SUPER_ADMIN'],
  },
  COMPLETED: {
    next: [],
    allowedRoles: [],
  },
};

export function transitionSkpwniStage(
  fromStatus: SkpwniStageStatus,
  toStatus: SkpwniStageStatus,
  actorRole: RoleCode
): { ok: boolean; error?: string } {
  const rule = SKPWNI_TRANSITIONS[fromStatus];
  if (!rule || !rule.next.includes(toStatus)) {
    return {
      ok: false,
      error: `Transisi SKPWNI dari ${fromStatus} ke ${toStatus} tidak diizinkan (tidak boleh melompati tahap).`,
    };
  }
  if (!rule.allowedRoles.includes(actorRole)) {
    return {
      ok: false,
      error: `Role ${actorRole} tidak berwenang memproses tahap ${fromStatus} → ${toStatus}.`,
    };
  }
  return { ok: true };
}
