export type RoleCode =
  | 'SUPER_ADMIN'
  | 'PEMDA_ADMIN'
  | 'DISTRICT_ADMIN'
  | 'VILLAGE_HEAD'
  | 'VILLAGE_SECRETARY'
  | 'VILLAGE_OPERATOR'
  | 'DESTINATION_VILLAGE_OPERATOR'
  | 'CITIZEN';

export type PermissionCode =
  | 'application.view'
  | 'application.create'
  | 'application.verify'
  | 'application.request_revision'
  | 'application.reject'
  | 'application.approve'
  | 'application.update_status'
  | 'document.view'
  | 'document.download'
  | 'report.view'
  | 'report.export'
  | 'user.manage'
  | 'role.assign'
  | 'audit.view';

export const ROLE_PERMISSIONS: Record<RoleCode, PermissionCode[]> = {
  SUPER_ADMIN: [
    'application.view',
    'application.create',
    'application.verify',
    'application.request_revision',
    'application.reject',
    'application.approve',
    'application.update_status',
    'document.view',
    'document.download',
    'report.view',
    'report.export',
    'user.manage',
    'role.assign',
    'audit.view',
  ],
  PEMDA_ADMIN: [
    'application.view',
    'document.view',
    'report.view',
    'report.export',
    'user.manage',
    'audit.view',
  ],
  DISTRICT_ADMIN: [
    'application.view',
    'application.verify',
    'application.update_status',
    'document.view',
    'document.download',
    'report.view',
    'audit.view',
  ],
  VILLAGE_HEAD: [
    'application.view',
    'application.approve',
    'application.reject',
    'application.update_status',
    'document.view',
    'document.download',
    'report.view',
    'audit.view',
  ],
  VILLAGE_SECRETARY: [
    'application.view',
    'application.verify',
    'application.request_revision',
    'application.update_status',
    'document.view',
    'document.download',
    'report.view',
  ],
  VILLAGE_OPERATOR: [
    'application.view',
    'application.verify',
    'application.request_revision',
    'application.update_status',
    'document.view',
    'document.download',
  ],
  DESTINATION_VILLAGE_OPERATOR: [
    'application.view',
    'application.verify',
    'application.request_revision',
    'application.update_status',
    'document.view',
    'document.download',
  ],
  CITIZEN: ['application.view', 'application.create', 'document.view'],
};

export interface AuthContextUser {
  id: string;
  username: string;
  fullName: string;
  role: RoleCode;
  regionId?: string;
  districtId?: string;
  villageId?: string;
  citizenId?: string;
}

export interface ScopedApplication {
  id: string;
  regionId: string;
  districtId: string;
  originVillageId: string;
  destinationVillageId?: string;
  citizenId: string;
}

export function hasPermission(role: RoleCode, permission: PermissionCode): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function canAccessApplication(
  user: AuthContextUser,
  app: ScopedApplication
): boolean {
  switch (user.role) {
    case 'SUPER_ADMIN':
      return true;
    case 'PEMDA_ADMIN':
      return Boolean(user.regionId && user.regionId === app.regionId);
    case 'DISTRICT_ADMIN':
      return Boolean(user.districtId && user.districtId === app.districtId);
    case 'VILLAGE_HEAD':
    case 'VILLAGE_SECRETARY':
    case 'VILLAGE_OPERATOR':
      return Boolean(user.villageId && user.villageId === app.originVillageId);
    case 'DESTINATION_VILLAGE_OPERATOR':
      return Boolean(user.villageId && user.villageId === app.destinationVillageId);
    case 'CITIZEN':
      return Boolean(user.citizenId && user.citizenId === app.citizenId);
    default:
      return false;
  }
}
