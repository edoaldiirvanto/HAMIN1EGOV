import crypto from 'crypto';

const STORAGE_SIGN_SECRET =
  process.env.STORAGE_SIGN_SECRET ?? 'dev-only-esurat-storage-sign-secret';

export function validateFileSignature(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 4) return false;
  const hex = buffer.subarray(0, 4).toString('hex').toUpperCase();

  if (mimeType === 'application/pdf') {
    // %PDF -> 25 50 44 46
    return hex.startsWith('25504446');
  }
  if (mimeType === 'image/jpeg') {
    // JPEG -> FF D8 FF
    return hex.startsWith('FFD8FF');
  }
  if (mimeType === 'image/png') {
    // PNG -> 89 50 4E 47
    return hex === '89504E47';
  }
  return false;
}

export function computeSha256(buffer: Buffer): string {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

export function createSignedDocumentUrl(
  storageKey: string,
  expiresInSeconds = 300
): string {
  const expiresAt = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const payload = `${storageKey}:${expiresAt}`;
  const sig = crypto
    .createHmac('sha256', STORAGE_SIGN_SECRET)
    .update(payload)
    .digest('base64url');
  return `/api/v1/documents/download?key=${encodeURIComponent(storageKey)}&exp=${expiresAt}&sig=${sig}`;
}

export interface OutputDocumentMetadata {
  documentNumber: string;
  templateVersion: string;
  issuedBy: string;
  issuedAt: string;
  qrVerificationCode: string;
  certifiedElectronicSignature: false;
}

export function generateOutputDocumentMetadata(
  trackingNumber: string,
  issuerName: string
): OutputDocumentMetadata {
  const issuedAt = new Date().toISOString();
  const qrVerificationCode = crypto
    .createHash('sha256')
    .update(`${trackingNumber}:${issuedAt}`)
    .digest('hex')
    .slice(0, 16)
    .toUpperCase();

  return {
    documentNumber: `SURAT-${trackingNumber}`,
    templateVersion: 'v1.0-pemda-pilot',
    issuedBy: issuerName,
    issuedAt,
    qrVerificationCode,
    certifiedElectronicSignature: false,
  };
}
