import { describe, it, expect } from 'vitest';
import {
  generateTrackingNumber,
  validateNIK,
  validateWhatsApp,
  validateUploadFile,
  maskNIK,
  maskPhone,
  formatTanggalIndonesia,
} from '../validation';

describe('Validation & Formatting Utilities', () => {
  it('generates tracking number in LD-YYYYMMDD-XXXX format', () => {
    const date = new Date('2025-01-15T08:30:00+07:00');
    const tracking = generateTrackingNumber(date, 43);
    expect(tracking).toBe('LD-20250115-0043');
  });

  it('validates 16-digit numeric NIK', () => {
    expect(validateNIK('1802012345671234').valid).toBe(true);
    expect(validateNIK('18020123').valid).toBe(false);
    expect(validateNIK('180201234567abcd').valid).toBe(false);
    expect(validateNIK('').valid).toBe(false);
  });

  it('validates Indonesian WhatsApp numbers', () => {
    expect(validateWhatsApp('081234567890').valid).toBe(true);
    expect(validateWhatsApp('6281234567890').valid).toBe(true);
    expect(validateWhatsApp('12345').valid).toBe(false);
    expect(validateWhatsApp('').valid).toBe(false);
  });

  it('validates upload file type (JPG/PNG/PDF) and max 5 MB size', () => {
    expect(
      validateUploadFile({ name: 'ktp.jpg', type: 'image/jpeg', size: 1_200_000 }).valid
    ).toBe(true);
    expect(
      validateUploadFile({ name: 'kk.pdf', type: 'application/pdf', size: 4_900_000 }).valid
    ).toBe(true);
    expect(
      validateUploadFile({ name: 'besar.jpg', type: 'image/jpeg', size: 5 * 1024 * 1024 + 1 }).valid
    ).toBe(false);
    expect(
      validateUploadFile({ name: 'script.exe', type: 'application/x-msdownload', size: 1000 }).valid
    ).toBe(false);
  });

  it('masks NIK and phone number properly', () => {
    expect(maskNIK('1802012345671234')).toBe('1802••••••••1234');
    expect(maskPhone('081234561234')).toBe('0812••••1234');
  });

  it('formats date in Indonesian DD MMMM YYYY', () => {
    expect(formatTanggalIndonesia('2025-01-17')).toBe('17 Januari 2025');
  });
});
