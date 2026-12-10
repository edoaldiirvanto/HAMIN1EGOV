import { AuthContextUser } from './rbac';
import {
  PILOT_DISTRICTS,
  PILOT_REGIONS,
  PILOT_VILLAGES,
  ServerApplicationRecord,
  listScopedApplications,
} from './repository';

export type SlaIndicator = 'NORMAL' | 'APPROACHING_LIMIT' | 'OVERDUE' | 'COMPLETED';

export interface SlaConfig {
  serviceSlug: string;
  targetHours: number;
  excludeCitizenRevisionTime: boolean;
  isOfficialStandard: false; // Target operasional internal; dapat diubah Pemda
}

export const INTERNAL_SLA_CONFIGS: Record<string, SlaConfig> = {
  surat_pindah: {
    serviceSlug: 'surat_pindah',
    targetHours: 72,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
  surat_domisili: {
    serviceSlug: 'surat_domisili',
    targetHours: 24,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
  sktm: {
    serviceSlug: 'sktm',
    targetHours: 48,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
  surat_usaha: {
    serviceSlug: 'surat_usaha',
    targetHours: 48,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
  surat_kelahiran: {
    serviceSlug: 'surat_kelahiran',
    targetHours: 48,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
  surat_kematian: {
    serviceSlug: 'surat_kematian',
    targetHours: 24,
    excludeCitizenRevisionTime: true,
    isOfficialStandard: false,
  },
};

export function computeSlaIndicator(
  submittedAt: string,
  status: ServerApplicationRecord['status'],
  serviceSlug: string,
  nowMs: number = Date.now()
): SlaIndicator {
  if (status === 'selesai') return 'COMPLETED';

  const config = INTERNAL_SLA_CONFIGS[serviceSlug] ?? { targetHours: 48 };
  const elapsedHours = (nowMs - new Date(submittedAt).getTime()) / (1000 * 60 * 60);

  if (elapsedHours > config.targetHours) return 'OVERDUE';
  if (elapsedHours >= config.targetHours * 0.75) return 'APPROACHING_LIMIT';
  return 'NORMAL';
}

export interface AnalyticsFilters {
  districtId?: string;
  villageId?: string;
  serviceSlug?: string;
  status?: string;
}

export function computeGovernmentAnalytics(
  user: AuthContextUser,
  filters: AnalyticsFilters = {},
  nowMs: number = Date.now()
) {
  let scoped = listScopedApplications(user);

  if (filters.districtId) {
    scoped = scoped.filter((a) => a.districtId === filters.districtId);
  }
  if (filters.villageId) {
    scoped = scoped.filter((a) => a.originVillageId === filters.villageId);
  }
  if (filters.serviceSlug) {
    scoped = scoped.filter((a) => a.serviceSlug === filters.serviceSlug);
  }
  if (filters.status) {
    scoped = scoped.filter((a) => a.status === filters.status);
  }

  const byService: Record<string, number> = {};
  let overdueCount = 0;
  let approachingCount = 0;

  for (const app of scoped) {
    byService[app.serviceSlug] = (byService[app.serviceSlug] ?? 0) + 1;
    const sla = computeSlaIndicator(app.submittedAt, app.status, app.serviceSlug, nowMs);
    if (sla === 'OVERDUE') overdueCount += 1;
    if (sla === 'APPROACHING_LIMIT') approachingCount += 1;
  }

  return {
    scope: {
      role: user.role,
      regionId: user.regionId ?? null,
      districtId: user.districtId ?? null,
      villageId: user.villageId ?? null,
    },
    territoryStats: {
      totalRegions: PILOT_REGIONS.length,
      totalDistricts: PILOT_DISTRICTS.length,
      totalVillages: PILOT_VILLAGES.length,
      activeVillages: PILOT_VILLAGES.length,
    },
    kpi: {
      total: scoped.length,
      baru: scoped.filter((a) => a.status === 'baru').length,
      diproses: scoped.filter(
        (a) => a.status === 'diproses_desa' || a.status === 'diproses_kecamatan'
      ).length,
      tertahan: scoped.filter((a) => a.status === 'tertahan').length,
      selesai: scoped.filter((a) => a.status === 'selesai').length,
      melewatiSla: overdueCount,
      mendekatiSla: approachingCount,
    },
    byService,
  };
}
