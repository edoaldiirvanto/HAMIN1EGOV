export type IntegrationLifecycleStatus =
  | 'NOT_PLANNED'
  | 'PLANNED'
  | 'WAITING_APPROVAL'
  | 'WAITING_CREDENTIALS'
  | 'SANDBOX_READY'
  | 'SANDBOX_TESTED'
  | 'PRODUCTION_CONNECTED'
  | 'PRODUCTION_VERIFIED'
  | 'SUSPENDED';

export type IdentityVerificationStatus =
  | 'INPUT_VALIDATED'
  | 'PENDING_EXTERNAL_VERIFICATION'
  | 'VERIFIED_BY_AUTHORIZED_SERVICE'
  | 'VERIFICATION_FAILED'
  | 'MANUAL_REVIEW_REQUIRED';

export interface IntegrationAdapter {
  id: string;
  name: string;
  category: 'IDENTITY' | 'E_SIGNATURE' | 'NOTIFICATION' | 'GOVERNMENT_SYSTEM';
  status: IntegrationLifecycleStatus;
  enabled: boolean;
  isMock: boolean;
  timeoutMs: number;
  maxRetries: number;
}

export const INTEGRATION_REGISTRY: IntegrationAdapter[] = [
  {
    id: 'dukcapil-siak',
    name: 'Dukcapil / SIAK Identity Verification',
    category: 'IDENTITY',
    status: 'WAITING_APPROVAL',
    enabled: false,
    isMock: true,
    timeoutMs: 5000,
    maxRetries: 2,
  },
  {
    id: 'bsre-tte',
    name: 'Penyelenggara Sertifikasi Elektronik (TTE)',
    category: 'E_SIGNATURE',
    status: 'WAITING_CREDENTIALS',
    enabled: false,
    isMock: true,
    timeoutMs: 8000,
    maxRetries: 2,
  },
  {
    id: 'whatsapp-business',
    name: 'WhatsApp Business Platform',
    category: 'NOTIFICATION',
    status: 'WAITING_CREDENTIALS',
    enabled: false,
    isMock: true,
    timeoutMs: 5000,
    maxRetries: 3,
  },
];

const processedIdempotencyKeys = new Set<string>();

export function checkAndRecordIdempotency(key: string): boolean {
  if (processedIdempotencyKeys.has(key)) {
    return false; // Duplicate request
  }
  processedIdempotencyKeys.add(key);
  return true;
}
