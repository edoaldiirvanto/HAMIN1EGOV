import { describe, it, expect } from 'vitest';
import { computeGovernmentAnalytics, computeSlaIndicator } from '../analytics';
import { SERVER_USERS, toPublicUser } from '../repository';

describe('Phase 3 Government Analytics & SLA Engine', () => {
  it('computes SLA indicators accurately based on elapsed hours', () => {
    const baseTime = new Date('2025-01-15T08:00:00Z').getTime();

    // Completed -> always COMPLETED
    expect(computeSlaIndicator('2025-01-10T08:00:00Z', 'selesai', 'surat_domisili', baseTime)).toBe(
      'COMPLETED'
    );

    // 10 hours elapsed on 24h SLA -> NORMAL
    expect(computeSlaIndicator('2025-01-14T22:00:00Z', 'baru', 'surat_domisili', baseTime)).toBe(
      'NORMAL'
    );

    // 20 hours elapsed on 24h SLA (>= 75%) -> APPROACHING_LIMIT
    expect(computeSlaIndicator('2025-01-14T12:00:00Z', 'baru', 'surat_domisili', baseTime)).toBe(
      'APPROACHING_LIMIT'
    );

    // 30 hours elapsed on 24h SLA -> OVERDUE
    expect(computeSlaIndicator('2025-01-14T02:00:00Z', 'baru', 'surat_domisili', baseTime)).toBe(
      'OVERDUE'
    );
  });

  it('scopes analytics strictly to user territory (Pemda vs District vs Village)', () => {
    const pemdaAdmin = toPublicUser(SERVER_USERS.find((u) => u.username === 'pemda.admin')!);
    const districtAdmin = toPublicUser(SERVER_USERS.find((u) => u.username === 'camat.satu')!);
    const opB = toPublicUser(SERVER_USERS.find((u) => u.username === 'operator.desa.b')!);

    const pemdaStats = computeGovernmentAnalytics(pemdaAdmin);
    const districtStats = computeGovernmentAnalytics(districtAdmin);
    const opBStats = computeGovernmentAnalytics(opB);

    expect(pemdaStats.kpi.total).toBe(2); // Sees both dist-pilot-01 and dist-pilot-02
    expect(districtStats.kpi.total).toBe(1); // Sees only dist-pilot-01
    expect(opBStats.kpi.total).toBe(0); // Sees only vil-pilot-b (0 apps)
  });
});
