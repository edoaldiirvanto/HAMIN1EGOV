export type ServiceSlug =
  | 'surat_pindah'
  | 'surat_domisili'
  | 'sktm'
  | 'surat_usaha'
  | 'surat_kelahiran'
  | 'surat_kematian';

export type ApplicationStatus =
  | 'baru'
  | 'diproses_desa'
  | 'diproses_kecamatan'
  | 'tertahan'
  | 'selesai';

export type StepStatus = 'selesai' | 'berjalan' | 'tertahan' | 'belum';

export type HoldReason = 'desa_belum_terhubung' | 'berkas_kurang' | null;

export interface ServiceType {
  slug: ServiceSlug;
  nama: string;
  namaSingkat: string;
  deskripsi: string;
  estimasiHari: string;
  ikon: string;
  populer: boolean;
  dokumenWajib: {
    id: string;
    label: string;
    keterangan: string;
  }[];
}

export interface Village {
  idDesa: string;
  nama: string;
  kecamatan: string;
  kabupaten: string;
  terhubungDukcapil: boolean;
}

export interface ApplicationDocument {
  id: string;
  jenis: string;
  label: string;
  filename: string;
  size: number;
  mimeType: string;
  previewUrl?: string;
  uploadedAt: string;
}

export interface ApplicationStep {
  id: number;
  nama: string;
  status: StepStatus;
  timestamp?: string;
  petugas?: string;
  catatan?: string;
  estimasi?: string;
}

export interface Application {
  ownerUserId?: string;
  nomorPengajuan: string;
  jenisLayanan: ServiceSlug;
  jenisSurat: string;
  nik: string;
  nikMasked: string;
  namaPemohon: string;
  tempatLahir: string;
  tanggalLahir: string;
  alamat: string;
  noWhatsApp: string;
  noWhatsAppMasked: string;
  desaAsal: string;
  desaTujuanId?: string;
  desaTujuan?: string;
  desaTujuanTerhubung: boolean;
  alasanPindah?: string;
  tanggalRencanaPindah?: string;
  keteranganTambahan?: string;
  detailTambahan?: Record<string, string>;
  tanggalPengajuan: string;
  statusTerkini: ApplicationStatus;
  alasanTertahan?: HoldReason;
  catatanTertahan?: string;
  estimasiSelesai: string;
  tahapan: ApplicationStep[];
  dokumen: ApplicationDocument[];
}

export interface NotificationWA {
  id: string;
  idPengajuan: string;
  nomorTujuan: string;
  pesan: string;
  terkirimPada: string;
  dibaca: boolean;
}

export interface ActivityLog {
  id: string;
  nomorPengajuan: string;
  namaPemohon: string;
  petugas: string;
  aksi: 'Pengajuan Baru' | 'Verifikasi Desa' | 'Teruskan ke Kecamatan' | 'Proses Manual' | 'Tandai Tertahan' | 'Selesai' | 'Unggah Berkas Tambahan';
  catatan: string;
  waktu: string;
}

export interface CitizenProfile {
  nik: string;
  nikMasked: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
  alamat: string;
  noWhatsApp: string;
  noWhatsAppMasked: string;
  desaAsal: string;
}

export interface AdminUser {
  username: string;
  nama: string;
  jabatan: string;
  desa: string;
}
