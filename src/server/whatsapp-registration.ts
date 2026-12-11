import crypto from 'crypto';
import { checkLoginRateLimit, hashPassword, verifyPassword } from './security';
import { isOtpTestMode, isWhatsAppCloudConfigured } from './env';
import { evaluatePasswordStrength } from '@/lib/password-strength';

export interface OtpRecord {
  phoneNormalized: string;
  otpHash: string;
  expiresAt: number;
  attempts: number;
  used: boolean;
}

export interface RegisteredCitizenAccount {
  id: string;
  fullName: string;
  phoneNormalized: string;
  role: 'CITIZEN';
  whatsappVerified: boolean;
  whatsappOptIn: boolean;
  villageId: string;
  passwordHash: string;
  createdAt: string;
}

const OTP_STORE = new Map<string, OtpRecord>();
export const REGISTERED_CITIZENS: RegisteredCitizenAccount[] = [];

export function normalizeIndonesianPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s-]/g, '').trim();
  if (/^08\d{8,12}$/.test(cleaned)) {
    return `+62${cleaned.slice(1)}`;
  }
  if (/^628\d{8,12}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^\+628\d{8,12}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

function hashOtp(otp: string): string {
  return crypto.createHash('sha256').update(otp).digest('hex');
}

const OTP_SIGN_SECRET =
  process.env.SESSION_SECRET ?? 'dev-only-esurat-otp-challenge-secret';

export function createSignedOtpChallenge(
  phoneNormalized: string,
  otpCode: string,
  nowMs: number = Date.now()
): string {
  const payload = Buffer.from(
    JSON.stringify({
      phoneNormalized,
      otpHash: hashOtp(otpCode),
      expiresAt: nowMs + 5 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', OTP_SIGN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySignedOtpChallenge(
  challengeToken: string,
  phoneNormalized: string,
  otpInput: string,
  nowMs: number = Date.now()
): { valid: boolean; error?: string } {
  const [payload, sig] = challengeToken.split('.');
  if (!payload || !sig) {
    return { valid: false, error: 'Challenge OTP tidak valid.' };
  }
  const expectedSig = crypto
    .createHmac('sha256', OTP_SIGN_SECRET)
    .update(payload)
    .digest('base64url');
  if (sig !== expectedSig) {
    return { valid: false, error: 'Signature challenge OTP tidak valid.' };
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed.phoneNormalized !== phoneNormalized) {
      return { valid: false, error: 'Nomor WhatsApp tidak cocok dengan challenge OTP.' };
    }
    if (nowMs > parsed.expiresAt) {
      return { valid: false, error: 'Kode OTP sudah kedaluwarsa.' };
    }
    if (hashOtp(otpInput.trim()) !== parsed.otpHash) {
      return { valid: false, error: 'Kode OTP tidak sesuai.' };
    }
    return { valid: true };
  } catch {
    return { valid: false, error: 'Format challenge OTP tidak valid.' };
  }
}

export function issueWhatsAppOtp(
  phoneNormalized: string,
  nowMs: number = Date.now()
): { ok: boolean; error?: string; devOtp?: string; challengeToken?: string; providerStatus: 'WHATSAPP_CLOUD_API' | 'NOT_CONFIGURED_DEV_MODE' } {
  if (!checkLoginRateLimit(`otp:${phoneNormalized}`, 3, 60_000)) {
    return {
      ok: false,
      error: 'Terlalu banyak permintaan kode OTP. Silakan tunggu 1 menit.',
      providerStatus: 'NOT_CONFIGURED_DEV_MODE',
    };
  }

  const otpCode = isOtpTestMode()
    ? '123456'
    : String(crypto.randomInt(100000, 999999));
  OTP_STORE.set(phoneNormalized, {
    phoneNormalized,
    otpHash: hashOtp(otpCode),
    expiresAt: nowMs + 5 * 60 * 1000, // 5 minutes
    attempts: 0,
    used: false,
  });

  const isConfigured = isWhatsAppCloudConfigured();
  const challengeToken = createSignedOtpChallenge(phoneNormalized, otpCode, nowMs);

  return {
    ok: true,
    devOtp: isOtpTestMode() ? otpCode : undefined,
    challengeToken,
    providerStatus: isConfigured ? 'WHATSAPP_CLOUD_API' : 'NOT_CONFIGURED_DEV_MODE',
  };
}

export function verifyWhatsAppOtp(
  phoneNormalized: string,
  otpInput: string,
  nowMs: number = Date.now()
): { valid: boolean; error?: string } {
  const record = OTP_STORE.get(phoneNormalized);
  if (!record) {
    return { valid: false, error: 'Kode OTP tidak ditemukan. Silakan minta kode baru.' };
  }
  if (record.used) {
    return { valid: false, error: 'Kode OTP sudah digunakan.' };
  }
  if (nowMs > record.expiresAt) {
    return { valid: false, error: 'Kode OTP sudah kedaluwarsa.' };
  }
  if (record.attempts >= 3) {
    return { valid: false, error: 'Batas percobaan OTP terlampaui. Minta kode baru.' };
  }

  record.attempts += 1;
  if (hashOtp(otpInput.trim()) !== record.otpHash) {
    return { valid: false, error: 'Kode OTP tidak sesuai.' };
  }

  record.used = true;
  const account = REGISTERED_CITIZENS.find((c) => c.phoneNormalized === phoneNormalized);
  if (account) {
    account.whatsappVerified = true;
  }
  return { valid: true };
}

export function registerCitizenAccount(input: {
  fullName: string;
  phone: string;
  password: string;
  villageId: string;
  whatsappOptIn: boolean;
}): { ok: boolean; error?: string; account?: RegisteredCitizenAccount } {
  const phoneNormalized = normalizeIndonesianPhone(input.phone);
  if (!phoneNormalized) {
    return { ok: false, error: 'Nomor WhatsApp tidak valid (contoh: 081234567890).' };
  }
  if (REGISTERED_CITIZENS.some((c) => c.phoneNormalized === phoneNormalized)) {
    return { ok: false, error: 'Nomor WhatsApp sudah terdaftar.' };
  }
  const pwEval = evaluatePasswordStrength(input.password);
  if (!pwEval.checks.minLength || pwEval.score < 3) {
    return {
      ok: false,
      error: 'Kata sandi terlalu lemah. Minimal 8 karakter dan penuhi kombinasi huruf/angka.',
    };
  }

  const account: RegisteredCitizenAccount = {
    id: `cit-reg-${Date.now()}`,
    fullName: input.fullName.trim(),
    phoneNormalized,
    role: 'CITIZEN',
    whatsappVerified: false,
    whatsappOptIn: input.whatsappOptIn,
    villageId: input.villageId,
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  REGISTERED_CITIZENS.unshift(account);
  return { ok: true, account };
}

export function authenticateRegisteredCitizen(
  identifier: string,
  password: string
): { ok: boolean; error?: string; account?: RegisteredCitizenAccount } {
  const cleaned = identifier.trim();
  if (!cleaned || !password) {
    return { ok: false, error: 'Nama/nomor WhatsApp dan kata sandi wajib diisi.' };
  }

  const normalizedPhone = normalizeIndonesianPhone(cleaned);
  let matches: RegisteredCitizenAccount[] = [];

  if (normalizedPhone) {
    matches = REGISTERED_CITIZENS.filter((c) => c.phoneNormalized === normalizedPhone);
  } else {
    const lowerName = cleaned.toLowerCase();
    matches = REGISTERED_CITIZENS.filter(
      (c) => c.fullName.trim().toLowerCase() === lowerName
    );
    if (matches.length > 1) {
      return {
        ok: false,
        error:
          'Terdapat lebih dari satu akun dengan nama tersebut. Silakan masuk menggunakan nomor WhatsApp Anda.',
      };
    }
  }

  const account = matches[0];
  if (!account || !verifyPassword(password, account.passwordHash)) {
    return { ok: false, error: 'Nama/nomor WhatsApp atau kata sandi tidak sesuai.' };
  }
  if (!account.whatsappVerified) {
    return {
      ok: false,
      error: 'Nomor WhatsApp akun ini belum diverifikasi melalui OTP.',
    };
  }
  return { ok: true, account };
}
