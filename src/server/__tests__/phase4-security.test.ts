import { describe, it, expect } from 'vitest';
import { createStructuredLog, redactSensitiveData } from '../logger';

describe('Phase 4 Security & Observability Hardening', () => {
  it('redacts NIK, password, token, and secret from structured logs', () => {
    const raw = {
      trackingNumber: 'LD-20250115-0042',
      nik: '1802012345671234',
      password: 'supersecretpassword',
      nested: {
        token: 'abc.def.ghi',
        action: 'LOGIN',
      },
    };

    const redacted = redactSensitiveData(raw);
    expect(redacted.nik).toBe('[REDACTED]');
    expect(redacted.password).toBe('[REDACTED]');
    expect((redacted.nested as Record<string, unknown>).token).toBe('[REDACTED]');
    expect((redacted.nested as Record<string, unknown>).action).toBe('LOGIN');
    expect(redacted.trackingNumber).toBe('LD-20250115-0042');
  });

  it('includes correlationId and timestamp in structured log entries', () => {
    const log = createStructuredLog('INFO', 'APPLICATION_CREATED', {
      trackingNumber: 'LD-20250115-0042',
      nik: '1802012345671234',
    });

    expect(log.correlationId).toBeDefined();
    expect(log.timestamp).toBeDefined();
    expect(log.meta.nik).toBe('[REDACTED]');
  });
});
