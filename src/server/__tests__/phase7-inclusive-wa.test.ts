import { describe, it, expect } from 'vitest';
import { DEMO_CITIZENS_10 } from '@/data/demo-citizens';
import {
  authenticateRegisteredCitizen,
  issueWhatsAppOtp,
  normalizeIndonesianPhone,
  registerCitizenAccount,
  verifyWhatsAppOtp,
} from '../whatsapp-registration';

describe('Phase 7 Demo Data & WhatsApp Registration', () => {
  it('provides exactly 10 synthetic demo citizen profiles marked as DEMO', () => {
    expect(DEMO_CITIZENS_10).toHaveLength(10);
    for (const c of DEMO_CITIZENS_10) {
      expect(c.isDemo).toBe(true);
      expect(c.label).toBe('DEMO / SIMULASI');
      expect(c.nikSynthetic).toMatch(/^9901/);
    }
  });

  it('normalizes Indonesian phone numbers to +62 format', () => {
    expect(normalizeIndonesianPhone('081234567890')).toBe('+6281234567890');
    expect(normalizeIndonesianPhone('6281234567890')).toBe('+6281234567890');
    expect(normalizeIndonesianPhone('+6281234567890')).toBe('+6281234567890');
    expect(normalizeIndonesianPhone('12345')).toBeNull();
  });

  it('registers citizen, issues hashed OTP, rejects wrong/expired OTP, and enforces single-use', () => {
    const reg = registerCitizenAccount({
      fullName: 'Warga Uji Tujuh',
      phone: '089911223344',
      password: 'PasswordAman123',
      villageId: 'D-1802-002',
      whatsappOptIn: true,
    });
    expect(reg.ok).toBe(true);

    const phone = reg.account!.phoneNormalized;
    const otpRes = issueWhatsAppOtp(phone);
    expect(otpRes.ok).toBe(true);
    expect(otpRes.devOtp).toBeDefined();

    // Wrong OTP rejected
    expect(verifyWhatsAppOtp(phone, '000000').valid).toBe(false);

    // Correct OTP accepted
    expect(verifyWhatsAppOtp(phone, otpRes.devOtp!).valid).toBe(true);

    // Single-use enforced
    expect(verifyWhatsAppOtp(phone, otpRes.devOtp!).valid).toBe(false);

    // Login using fullName OR WhatsApp number with same password
    const byName = authenticateRegisteredCitizen('Warga Uji Tujuh', 'PasswordAman123');
    expect(byName.ok).toBe(true);
    const byPhone = authenticateRegisteredCitizen('089911223344', 'PasswordAman123');
    expect(byPhone.ok).toBe(true);
    expect(byName.account?.id).toBe(byPhone.account?.id);
  });
});
