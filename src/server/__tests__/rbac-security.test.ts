import { describe, it, expect } from 'vitest';
import { canAccessApplication, hasPermission } from '../rbac';
import {
  checkLoginRateLimit,
  hashPassword,
  resetLoginRateLimit,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from '../security';
import { SERVER_APPLICATIONS, SERVER_USERS, toPublicUser } from '../repository';

describe('RBAC, Territorial Isolation & Security Tests', () => {
  const appVillageA = SERVER_APPLICATIONS[0]; // vil-pilot-a, dist-pilot-01, cit-01
  const appVillageC = SERVER_APPLICATIONS[1]; // vil-pilot-c, dist-pilot-02, cit-02

  it('prevents cross-village access by village operator (IDOR/BOLA)', () => {
    const opB = toPublicUser(SERVER_USERS.find((u) => u.username === 'operator.desa.b')!);
    expect(canAccessApplication(opB, appVillageA)).toBe(false);
    expect(canAccessApplication(opB, appVillageC)).toBe(false);
  });

  it('prevents cross-district access by district admin', () => {
    const camatSatu = toPublicUser(SERVER_USERS.find((u) => u.username === 'camat.satu')!);
    expect(canAccessApplication(camatSatu, appVillageA)).toBe(true);
    expect(canAccessApplication(camatSatu, appVillageC)).toBe(false);
  });

  it('prevents citizen from accessing another citizen application', () => {
    const citizen1 = toPublicUser(SERVER_USERS.find((u) => u.username === 'warga.pilot.1')!);
    expect(canAccessApplication(citizen1, appVillageA)).toBe(true);
    expect(canAccessApplication(citizen1, appVillageC)).toBe(false);
  });

  it('enforces granular permissions and blocks privilege escalation', () => {
    expect(hasPermission('VILLAGE_OPERATOR', 'application.verify')).toBe(true);
    expect(hasPermission('VILLAGE_OPERATOR', 'application.approve')).toBe(false);
    expect(hasPermission('VILLAGE_OPERATOR', 'role.assign')).toBe(false);
    expect(hasPermission('CITIZEN', 'application.update_status')).toBe(false);
    expect(hasPermission('VILLAGE_HEAD', 'application.approve')).toBe(true);
  });

  it('hashes passwords securely and rejects tampered session tokens', () => {
    const hash = hashPassword('PemdaPilot2025!');
    expect(verifyPassword('PemdaPilot2025!', hash)).toBe(true);
    expect(verifyPassword('WrongPassword', hash)).toBe(false);

    const opA = toPublicUser(SERVER_USERS.find((u) => u.username === 'operator.desa.a')!);
    const token = signSessionToken(opA);
    expect(verifySessionToken(token)?.username).toBe('operator.desa.a');
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });

  it('enforces login rate limiting after 5 attempts', () => {
    const key = 'test-ip:operator.desa.a';
    resetLoginRateLimit(key);
    for (let i = 0; i < 5; i++) {
      expect(checkLoginRateLimit(key, 5, 60_000)).toBe(true);
    }
    expect(checkLoginRateLimit(key, 5, 60_000)).toBe(false);
    resetLoginRateLimit(key);
  });
});
