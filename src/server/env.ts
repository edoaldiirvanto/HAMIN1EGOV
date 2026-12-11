export function isDemoMode(): boolean {
  if (process.env.APP_ENV === 'production' || process.env.DEMO_MODE === 'false') {
    return false;
  }
  return true;
}

export function isOtpTestMode(): boolean {
  if (!isDemoMode()) return false;
  if (process.env.OTP_TEST_MODE === 'false') return false;
  return true;
}

export function getWhatsAppTestRecipient(): string {
  return process.env.WHATSAPP_TEST_RECIPIENT ?? '+6285709646253';
}

export function isWhatsAppCloudConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
  );
}
