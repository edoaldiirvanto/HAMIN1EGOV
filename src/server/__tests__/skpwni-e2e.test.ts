import { describe, it, expect } from 'vitest';
import { transitionSkpwniStage } from '../skpwni-workflow';
import { canAccessApplication } from '../rbac';
import { SERVER_APPLICATIONS, SERVER_USERS, toPublicUser } from '../repository';

describe('End-to-End Surat Pindah (SKPWNI) Workflow & Role Isolation', () => {
  const skpwniApp = SERVER_APPLICATIONS[0]; // vil-pilot-a -> vil-pilot-b

  it('completes all 5 SKPWNI stages across Citizen, Origin Village, District, and Destination Village', () => {
    // 1. Origin Village Operator starts verification
    expect(transitionSkpwniStage('SUBMITTED', 'UNDER_VERIFICATION', 'VILLAGE_OPERATOR').ok).toBe(true);

    // 2. Origin Village Head forwards to District
    expect(
      transitionSkpwniStage('UNDER_VERIFICATION', 'PENDING_DISTRICT_PROCESSING', 'VILLAGE_HEAD').ok
    ).toBe(true);

    // 3. District Admin receives, processes SKPWNI, and forwards to Destination Village
    expect(
      transitionSkpwniStage('PENDING_DISTRICT_PROCESSING', 'DISTRICT_RECEIVED', 'DISTRICT_ADMIN').ok
    ).toBe(true);
    expect(
      transitionSkpwniStage('DISTRICT_RECEIVED', 'DISTRICT_PROCESSING', 'DISTRICT_ADMIN').ok
    ).toBe(true);
    expect(
      transitionSkpwniStage('DISTRICT_PROCESSING', 'PENDING_DESTINATION_VILLAGE', 'DISTRICT_ADMIN').ok
    ).toBe(true);

    // 4. Destination Village Operator receives, processes, and completes
    expect(
      transitionSkpwniStage(
        'PENDING_DESTINATION_VILLAGE',
        'DESTINATION_VILLAGE_RECEIVED',
        'DESTINATION_VILLAGE_OPERATOR'
      ).ok
    ).toBe(true);
    expect(
      transitionSkpwniStage(
        'DESTINATION_VILLAGE_RECEIVED',
        'DESTINATION_VILLAGE_PROCESSING',
        'DESTINATION_VILLAGE_OPERATOR'
      ).ok
    ).toBe(true);
    expect(
      transitionSkpwniStage(
        'DESTINATION_VILLAGE_PROCESSING',
        'COMPLETED',
        'DESTINATION_VILLAGE_OPERATOR'
      ).ok
    ).toBe(true);
  });

  it('blocks skipping stages and unauthorized cross-role actions', () => {
    // Cannot jump from SUBMITTED directly to COMPLETED
    expect(transitionSkpwniStage('SUBMITTED', 'COMPLETED', 'SUPER_ADMIN').ok).toBe(false);

    // Destination Village Operator cannot process District stage
    expect(
      transitionSkpwniStage(
        'PENDING_DISTRICT_PROCESSING',
        'DISTRICT_RECEIVED',
        'DESTINATION_VILLAGE_OPERATOR'
      ).ok
    ).toBe(false);

    // Destination Village Operator can access app destined for vil-pilot-b, but not app-002
    const destOp = toPublicUser(SERVER_USERS.find((u) => u.username === 'operator.tujuan.b')!);
    expect(canAccessApplication(destOp, skpwniApp)).toBe(true);
    expect(canAccessApplication(destOp, SERVER_APPLICATIONS[1])).toBe(false);
  });
});
