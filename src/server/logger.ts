import crypto from 'crypto';

const SENSITIVE_KEYS = ['nik', 'password', 'passwordhash', 'token', 'secret', 'authorization'];

export function redactSensitiveData(obj: Record<string, unknown>): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (SENSITIVE_KEYS.includes(key.toLowerCase())) {
      sanitized[key] = '[REDACTED]';
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      sanitized[key] = redactSensitiveData(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export function createStructuredLog(
  level: 'INFO' | 'WARN' | 'ERROR',
  event: string,
  meta: Record<string, unknown> = {},
  correlationId: string = crypto.randomUUID()
) {
  return {
    timestamp: new Date().toISOString(),
    level,
    event,
    correlationId,
    meta: redactSensitiveData(meta),
  };
}
