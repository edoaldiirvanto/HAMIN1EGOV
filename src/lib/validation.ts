export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function generateTrackingNumber(date: Date = new Date(), sequence?: number): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const seq = sequence ?? Math.floor(1000 + Math.random() * 9000);
  const seqStr = String(seq).padStart(4, '0');
  return `LD-${yyyy}${mm}${dd}-${seqStr}`;
}

export function validateNIK(nik: string): ValidationResult {
  const cleaned = nik.trim();
  if (!cleaned) {
    return { valid: false, error: 'NIK wajib diisi' };
  }
  if (!/^\d{16}$/.test(cleaned)) {
    return { valid: false, error: 'NIK harus terdiri dari 16 digit angka' };
  }
  return { valid: true };
}

export function validateWhatsApp(phone: string): ValidationResult {
  const cleaned = phone.replace(/[\s-]/g, '').trim();
  if (!cleaned) {
    return { valid: false, error: 'Nomor WhatsApp wajib diisi' };
  }
  if (!/^(08|628)\d{8,12}$/.test(cleaned)) {
    return { valid: false, error: 'Masukkan nomor WhatsApp yang valid (contoh: 081234567890)' };
  }
  return { valid: true };
}

export function validateUploadFile(file: { name: string; type: string; size: number }): ValidationResult {
  const ext = file.name.split('.').pop()?.toLowerCase();
  const validExt = ext === 'jpg' || ext === 'jpeg' || ext === 'png' || ext === 'pdf';
  if (!ALLOWED_MIME_TYPES.includes(file.type) && !validExt) {
    return { valid: false, error: 'Format file tidak didukung. Gunakan JPG, PNG, atau PDF.' };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: 'File terlalu besar (maks 5 MB)' };
  }
  return { valid: true };
}

export function maskNIK(nik: string): string {
  if (!nik || nik.length < 8) return nik;
  return `${nik.slice(0, 4)}••••••••${nik.slice(-4)}`;
}

export function maskPhone(phone: string): string {
  if (!phone || phone.length < 8) return phone;
  return `${phone.slice(0, 4)}••••${phone.slice(-4)}`;
}

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatTanggalIndonesia(dateInput: string | Date): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return String(dateInput);
  const day = d.getDate();
  const month = BULAN_ID[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export function formatWaktuIndonesia(dateInput: string | Date): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return String(dateInput);
  const tanggal = formatTanggalIndonesia(d);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${tanggal}, ${hh}:${mm} WIB`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
