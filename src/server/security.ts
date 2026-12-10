import crypto from 'crypto';
import { AuthContextUser } from './rbac';

const SESSION_SECRET =
  process.env.SESSION_SECRET ?? 'dev-only-lacakdesa-session-secret-change-in-prod';
const NIK_HMAC_SECRET =
  process.env.NIK_HMAC_SECRET ?? 'dev-only-lacakdesa-nik-hmac-secret';

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const keyBuffer = Buffer.from(keyHex, 'hex');
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}

export function hmacNIK(nik: string): string {
  return crypto.createHmac('sha256', NIK_HMAC_SECRET).update(nik.trim()).digest('hex');
}

export function signSessionToken(user: AuthContextUser): string {
  const payload = Buffer.from(
    JSON.stringify({
      user,
      exp: Date.now() + 8 * 60 * 60 * 1000, // 8 hours
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): AuthContextUser | null {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed.user as AuthContextUser;
  } catch {
    return null;
  }
}

// In-memory sliding window rate limiter for login
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkLoginRateLimit(key: string, maxAttempts = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxAttempts) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function resetLoginRateLimit(key: string): void {
  loginAttempts.delete(key);
}
