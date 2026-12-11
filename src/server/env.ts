export function isDemoMode(): boolean {
  if (process.env.APP_ENV === 'production' && process.env.DEMO_MODE !== 'true') {
    return false;
  }
  return (
    process.env.DEMO_MODE === 'true' ||
    process.env.APP_ENV === 'demo' ||
    process.env.NODE_ENV !== 'production'
  );
}

export function isOtpTestMode(): boolean {
  if (!isDemoMode()) return false;
  return process.env.OTP_TEST_MODE === 'true' || process.env.NODE_ENV !== 'production';
}

export function getWhatsAppTestRecipient(): string {
  return process.env.WHATSAPP_TEST_RECIPIENT ?? '+6285709646253';
}

export function isWhatsAppCloudConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
  );
}
