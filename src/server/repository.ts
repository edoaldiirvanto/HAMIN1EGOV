import { AuthContextUser, RoleCode, canAccessApplication } from './rbac';
import { hashPassword } from './security';

export interface ServerUserRecord extends AuthContextUser {
  passwordHash: string;
}

export const PILOT_REGIONS = [
  { id: 'reg-pilot-01', code: '1800', name: 'Kabupaten Pilot Pemda' },
];

export const PILOT_DISTRICTS = [
  { id: 'dist-pilot-01', regionId: 'reg-pilot-01', code: '180001', name: 'Kecamatan Pilot Satu' },
  { id: 'dist-pilot-02', regionId: 'reg-pilot-01', code: '180002', name: 'Kecamatan Pilot Dua' },
];

export const PILOT_VILLAGES = [
  {
    id: 'vil-pilot-a',
    districtId: 'dist-pilot-01',
    code: '18000101',
    name: 'Desa Pilot A',
    dukcapilConnected: true,
  },
  {
    id: 'vil-pilot-b',
    districtId: 'dist-pilot-01',
    code: '18000102',
    name: 'Desa Pilot B',
    dukcapilConnected: false,
  },
  {
    id: 'vil-pilot-c',
    districtId: 'dist-pilot-02',
    code: '18000201',
    name: 'Desa Pilot C',
    dukcapilConnected: false,
  },
];

const DEMO_PASSWORD_HASH = hashPassword('PemdaPilot2025!');

export const SERVER_USERS: ServerUserRecord[] = [
  {
    id: 'usr-super-01',
    username: 'superadmin',
    fullName: 'Super Admin Sistem',
    role: 'SUPER_ADMIN',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-pemda-01',
    username: 'pemda.admin',
    fullName: 'Admin Pemda Pilot',
    role: 'PEMDA_ADMIN',
    regionId: 'reg-pilot-01',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-dist-01',
    username: 'camat.satu',
    fullName: 'Admin Kecamatan Pilot Satu',
    role: 'DISTRICT_ADMIN',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-op-a',
    username: 'operator.desa.a',
    fullName: 'Operator Desa Pilot A',
    role: 'VILLAGE_OPERATOR',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    villageId: 'vil-pilot-a',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-op-b',
    username: 'operator.desa.b',
    fullName: 'Operator Desa Pilot B',
    role: 'VILLAGE_OPERATOR',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    villageId: 'vil-pilot-b',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-tujuan-b',
    username: 'operator.tujuan.b',
    fullName: 'Petugas Desa Tujuan B',
    role: 'DESTINATION_VILLAGE_OPERATOR',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    villageId: 'vil-pilot-b',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-kades-a',
    username: 'kades.desa.a',
    fullName: 'Kepala Desa Pilot A',
    role: 'VILLAGE_HEAD',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    villageId: 'vil-pilot-a',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-cit-01',
    username: 'warga.pilot.1',
    fullName: 'Siti Nur Aisyah',
    role: 'CITIZEN',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    villageId: 'vil-pilot-a',
    citizenId: 'cit-01',
    passwordHash: DEMO_PASSWORD_HASH,
  },
  {
    id: 'usr-cit-02',
    username: 'warga.pilot.2',
    fullName: 'Ahmad Rizky Pratama',
    role: 'CITIZEN',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-02',
    villageId: 'vil-pilot-c',
    citizenId: 'cit-02',
    passwordHash: DEMO_PASSWORD_HASH,
  },
];

export interface ServerApplicationRecord {
  id: string;
  trackingNumber: string;
  citizenId: string;
  citizenName: string;
  nikMasked: string;
  serviceSlug: string;
  serviceName: string;
  regionId: string;
  districtId: string;
  originVillageId: string;
  destinationVillageId?: string;
  status: 'baru' | 'diproses_desa' | 'diproses_kecamatan' | 'tertahan' | 'selesai';
  submittedAt: string;
}

export interface ServerStatusHistoryRecord {
  id: string;
  applicationId: string;
  actorUserId: string;
  fromStatus: string | null;
  toStatus: string;
  note: string;
  createdAt: string;
}

export interface ServerAuditLogRecord {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}

export const SERVER_APPLICATIONS: ServerApplicationRecord[] = [
  {
    id: 'app-001',
    trackingNumber: 'LD-20250115-0042',
    citizenId: 'cit-01',
    citizenName: 'Siti Nur Aisyah',
    nikMasked: '9901••••••••0001',
    serviceSlug: 'surat_pindah',
    serviceName: 'Surat Keterangan Pindah (SKPWNI)',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-01',
    originVillageId: 'vil-pilot-a',
    destinationVillageId: 'vil-pilot-b',
    status: 'diproses_kecamatan',
    submittedAt: '2025-01-15T08:30:00Z',
  },
  {
    id: 'app-002',
    trackingNumber: 'LD-20250115-0043',
    citizenId: 'cit-02',
    citizenName: 'Ahmad Rizky Pratama',
    nikMasked: '9901••••••••0002',
    serviceSlug: 'surat_domisili',
    serviceName: 'Surat Keterangan Domisili',
    regionId: 'reg-pilot-01',
    districtId: 'dist-pilot-02',
    originVillageId: 'vil-pilot-c',
    status: 'baru',
    submittedAt: '2025-01-15T09:00:00Z',
  },
];

export const SERVER_STATUS_HISTORY: ServerStatusHistoryRecord[] = [
  {
    id: 'hist-001',
    applicationId: 'app-001',
    actorUserId: 'usr-cit-01',
    fromStatus: null,
    toStatus: 'baru',
    note: 'Pengajuan diterima sistem.',
    createdAt: '2025-01-15T08:30:00Z',
  },
];

export const SERVER_AUDIT_LOGS: ServerAuditLogRecord[] = [];

export function listScopedApplications(user: AuthContextUser): ServerApplicationRecord[] {
  return SERVER_APPLICATIONS.filter((app) => canAccessApplication(user, app));
}

export function getScopedApplicationById(
  user: AuthContextUser,
  id: string
): ServerApplicationRecord | null {
  const app = SERVER_APPLICATIONS.find((a) => a.id === id || a.trackingNumber === id);
  if (!app) return null;
  if (!canAccessApplication(user, app)) return null;
  return app;
}

export function createAuditLog(
  actorId: string,
  action: string,
  entityType: string,
  entityId: string
): void {
  SERVER_AUDIT_LOGS.unshift({
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actorId,
    action,
    entityType,
    entityId,
    createdAt: new Date().toISOString(),
  });
}

export function toPublicUser(u: ServerUserRecord): AuthContextUser {
  return {
    id: u.id,
    username: u.username,
    fullName: u.fullName,
    role: u.role as RoleCode,
    regionId: u.regionId,
    districtId: u.districtId,
    villageId: u.villageId,
    citizenId: u.citizenId,
  };
}
