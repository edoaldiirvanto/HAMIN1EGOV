import { describe, it, expect } from 'vitest';
import {
  INTEGRATION_REGISTRY,
  checkAndRecordIdempotency,
} from '../integrations';

describe('Phase 6 Enterprise Integration & Idempotency', () => {
  it('marks all external government and notification adapters as disabled/mock until authorized', () => {
    expect(INTEGRATION_REGISTRY.length).toBeGreaterThanOrEqual(3);
    for (const adapter of INTEGRATION_REGISTRY) {
      expect(adapter.enabled).toBe(false);
      expect(adapter.isMock).toBe(true);
      expect(adapter.status).not.toBe('PRODUCTION_CONNECTED');
      expect(adapter.status).not.toBe('PRODUCTION_VERIFIED');
    }
  });

  it('prevents duplicate processing via idempotency keys', () => {
    const key = `idem-${Date.now()}`;
    expect(checkAndRecordIdempotency(key)).toBe(true);
    expect(checkAndRecordIdempotency(key)).toBe(false);
  });
});
