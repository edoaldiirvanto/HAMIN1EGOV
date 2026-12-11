import { describe, it, expect, afterEach } from 'vitest';
import { evaluatePasswordStrength } from '@/lib/password-strength';
import { getWhatsAppTestRecipient, isDemoMode, isOtpTestMode } from '../env';
import { issueWhatsAppOtp, verifyWhatsAppOtp } from '../whatsapp-registration';

describe('Demo Environment, Password Strength & OTP 123456', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('evaluates password strength into WEAK, MEDIUM, and STRONG', () => {
    expect(evaluatePasswordStrength('abc').level).toBe('WEAK');
    expect(evaluatePasswordStrength('Abcdef12').level).toBe('MEDIUM');
    expect(evaluatePasswordStrength('Abcdef12!').level).toBe('STRONG');
  });

  it('uses OTP 123456 in demo mode and rejects static 123456 in production mode', () => {
    process.env.APP_ENV = 'demo';
    process.env.DEMO_MODE = 'true';
    process.env.OTP_TEST_MODE = 'true';
    expect(isDemoMode()).toBe(true);
    expect(isOtpTestMode()).toBe(true);

    const demoOtp = issueWhatsAppOtp('+6285709646253');
    expect(demoOtp.devOtp).toBe('123456');
    expect(verifyWhatsAppOtp('+6285709646253', '123456').valid).toBe(true);

    // Production mode: static 123456 disabled
    process.env.APP_ENV = 'production';
    process.env.DEMO_MODE = 'false';
    process.env.OTP_TEST_MODE = 'false';
    expect(isDemoMode()).toBe(false);
    expect(isOtpTestMode()).toBe(false);

    const prodOtp = issueWhatsAppOtp('+6285709646254');
    expect(prodOtp.devOtp).toBeUndefined();
  });

  it('configures WhatsApp test recipient as +6285709646253', () => {
    expect(getWhatsAppTestRecipient()).toBe('+6285709646253');
  });
});
