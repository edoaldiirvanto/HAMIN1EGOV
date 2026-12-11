'use client';

import React, { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  Pencil,
  AlertTriangle,
  Upload,
  Trash2,
  FileText,
  Copy,
  Check,
  Search,
  ChevronDown,
  ChevronUp,
  Loader2,
} from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { IntegrationBadge } from '@/components/ui/StatusBadge';
import { SERVICES, VILLAGES } from '@/data/seed';
import { useLacakDesa } from '@/lib/store';
import {
  formatFileSize,
  formatTanggalIndonesia,
  maskPhone,
  validateNIK,
  validateUploadFile,
  validateWhatsApp,
} from '@/lib/validation';
import { Application, ApplicationDocument, ServiceSlug } from '@/types/lacakdesa';

export default function WizardPengajuanPage() {
  const params = useParams();
  const router = useRouter();
  const slug = (params?.slug as ServiceSlug) ?? 'surat_pindah';
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  const { profile, submitApplication, showToast } = useLacakDesa();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<Application | null>(null);
  const [copied, setCopied] = useState(false);

  // Step 1: Data Diri (kosong secara default; opsional tombol "Isi dari Profil")
  const [dataDiri, setDataDiri] = useState({
    nik: '',
    nama: '',
    tempatLahir: '',
    tanggalLahir: '',
    alamat: '',
    noWhatsApp: '',
  });
  const [editableFields, setEditableFields] = useState<Record<string, boolean>>({
    nik: true,
    nama: true,
    tempatLahir: true,
    tanggalLahir: true,
    alamat: true,
    noWhatsApp: true,
  });
  const [step1Errors, setStep1Errors] = useState<Record<string, string>>({});

  // Step 2: Detail Permohonan
  const [villageQuery, setVillageQuery] = useState('');
  const [showVillageDropdown, setShowVillageDropdown] = useState(false);
  const [desaTujuanId, setDesaTujuanId] = useState('');
  const [alasanPindah, setAlasanPindah] = useState('Keluarga');
  const [tanggalRencanaPindah, setTanggalRencanaPindah] = useState('');
  const [keteranganTambahan, setKeteranganTambahan] = useState('');
  const [detailTambahan, setDetailTambahan] = useState<Record<string, string>>({
    keperluan: '',
    penghasilan: '',
    namaUsaha: '',
    jenisUsaha: '',
    namaBayi: '',
    namaAlmarhum: '',
  });
  const [step2Error, setStep2Error] = useState('');

  // Step 3: Upload Berkas
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, ApplicationDocument>>({});
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});

  // Step 4: Review & Konfirmasi
  const [agreed, setAgreed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    layanan: true,
    dataDiri: true,
    detail: true,
    berkas: true,
  });

  const selectedVillage = useMemo(
    () => VILLAGES.find((v) => v.idDesa === desaTujuanId),
    [desaTujuanId]
  );

  const filteredVillages = useMemo(() => {
    const q = villageQuery.toLowerCase().trim();
    if (!q) return VILLAGES;
    return VILLAGES.filter(
      (v) =>
        v.nama.toLowerCase().includes(q) ||
        v.kecamatan.toLowerCase().includes(q) ||
        v.kabupaten.toLowerCase().includes(q)
    );
  }, [villageQuery]);

  const toggleEditField = (field: string) => {
    setEditableFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleNextStep1 = () => {
    const errors: Record<string, string> = {};
    const nikCheck = validateNIK(dataDiri.nik);
    if (!nikCheck.valid) errors.nik = nikCheck.error!;
    if (!dataDiri.nama.trim()) errors.nama = 'Nama lengkap wajib diisi';
    if (!dataDiri.tempatLahir.trim()) errors.tempatLahir = 'Tempat lahir wajib diisi';
    if (!dataDiri.tanggalLahir) errors.tanggalLahir = 'Tanggal lahir wajib diisi';
    if (!dataDiri.alamat.trim()) errors.alamat = 'Alamat wajib diisi';
    const waCheck = validateWhatsApp(dataDiri.noWhatsApp);
    if (!waCheck.valid) errors.noWhatsApp = waCheck.error!;

    setStep1Errors(errors);
    if (Object.keys(errors).length === 0) {
      setStep(2);
    }
  };

  const handleNextStep2 = () => {
    if (service.slug === 'surat_pindah') {
      if (!desaTujuanId) {
        setStep2Error('Silakan pilih desa tujuan terlebih dahulu.');
        return;
      }
      if (!tanggalRencanaPindah) {
        setStep2Error('Silakan tentukan tanggal rencana pindah.');
        return;
      }
    } else if (service.slug === 'sktm' && !detailTambahan.penghasilan.trim()) {
      setStep2Error('Silakan isi perkiraan penghasilan per bulan.');
      return;
    } else if (service.slug === 'surat_usaha' && !detailTambahan.namaUsaha.trim()) {
      setStep2Error('Silakan isi nama usaha Anda.');
      return;
    }
    setStep2Error('');
    setStep(3);
  };

  const handleFileChange = (docId: string, docLabel: string, file?: File) => {
    if (!file) return;
    const check = validateUploadFile({
      name: file.name,
      type: file.type,
      size: file.size,
    });
    if (!check.valid) {
      setUploadErrors((prev) => ({ ...prev, [docId]: check.error! }));
      return;
    }

    setUploadErrors((prev) => {
      const next = { ...prev };
      delete next[docId];
      return next;
    });

    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined;

    setUploadedDocs((prev) => ({
      ...prev,
      [docId]: {
        id: `doc-${docId}-${Date.now()}`,
        jenis: docId,
        label: docLabel,
        filename: file.name,
        size: file.size,
        mimeType: file.type,
        previewUrl,
        uploadedAt: new Date().toISOString(),
      },
    }));
    showToast(`${docLabel} berhasil diunggah`, 'success');
  };

  const handleRemoveDoc = (docId: string) => {
    setUploadedDocs((prev) => {
      const next = { ...prev };
      delete next[docId];
      return next;
    });
  };

  const allDocsUploaded = service.dokumenWajib.every((d) => Boolean(uploadedDocs[d.id]));

  const handleNextStep3 = () => {
    if (!allDocsUploaded) {
      showToast('Lengkapi semua berkas wajib untuk melanjutkan', 'warning');
      return;
    }
    setStep(4);
  };

  const handleSubmit = () => {
    if (!agreed || isSubmitting) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const created = submitApplication({
        jenisLayanan: service.slug,
        nik: dataDiri.nik,
        namaPemohon: dataDiri.nama,
        tempatLahir: dataDiri.tempatLahir,
        tanggalLahir: dataDiri.tanggalLahir,
        alamat: dataDiri.alamat,
        noWhatsApp: dataDiri.noWhatsApp,
        desaTujuanId: service.slug === 'surat_pindah' ? desaTujuanId : undefined,
        alasanPindah: service.slug === 'surat_pindah' ? alasanPindah : undefined,
        tanggalRencanaPindah:
          service.slug === 'surat_pindah' ? tanggalRencanaPindah : undefined,
        keteranganTambahan: keteranganTambahan || undefined,
        detailTambahan,
        dokumen: Object.values(uploadedDocs),
      });
      setSubmittedApp(created);
      setIsSubmitting(false);
      setStep(5);
      showToast('Pengajuan berhasil dikirim!', 'success');
    }, 600);
  };

  const handleCopyTracking = async () => {
    if (!submittedApp) return;
    try {
      await navigator.clipboard.writeText(submittedApp.nomorPengajuan);
      setCopied(true);
      showToast('Nomor pengajuan berhasil disalin', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Salin manual nomor: ' + submittedApp.nomorPengajuan, 'info');
    }
  };

  const stepTitles: Record<number, string> = {
    1: 'Data Diri',
    2: 'Detail Permohonan',
    3: 'Upload Berkas',
    4: 'Review & Konfirmasi',
    5: 'Pengajuan Terkirim',
  };

  return (
    <MobileShell
      title={step <= 4 ? `${service.namaSingkat} (${step}/4)` : 'Pengajuan Terkirim'}
      backHref={step === 1 ? '/ajukan' : undefined}
      hideNav
    >
      {/* Progress Bar for Steps 1-4 */}
      {step <= 4 && (
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280] mb-2">
            <span>Langkah {step} dari 4 · {stepTitles[step]}</span>
            <span>{step * 25}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className="h-full rounded-full bg-[#1E40AF] transition-all duration-300"
              style={{ width: `${step * 25}%` }}
            />
          </div>
        </div>
      )}

      {/* STEP 1: DATA DIRI */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#1E40AF]/20 bg-[#1E40AF]/5 p-3.5 text-sm text-[#1E3A8A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Silakan isi data diri pemohon dengan lengkap dan benar.</span>
            <button
              type="button"
              onClick={() =>
                setDataDiri({
                  nik: profile.nik,
                  nama: profile.nama,
                  tempatLahir: profile.tempatLahir,
                  tanggalLahir: profile.tanggalLahir,
                  alamat: profile.alamat,
                  noWhatsApp: profile.noWhatsApp,
                })
              }
              className="shrink-0 rounded-lg border border-[#1E40AF]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#1E40AF]/10"
            >
              Isi dari Profil
            </button>
          </div>

          {(
            [
              { key: 'nik', label: 'NIK (16 Digit)', type: 'text' },
              { key: 'nama', label: 'Nama Lengkap', type: 'text' },
              { key: 'tempatLahir', label: 'Tempat Lahir', type: 'text' },
              { key: 'tanggalLahir', label: 'Tanggal Lahir', type: 'date' },
              { key: 'alamat', label: 'Alamat Lengkap', type: 'text' },
              { key: 'noWhatsApp', label: 'Nomor WhatsApp Aktif', type: 'tel' },
            ] as const
          ).map(({ key, label, type }) => {
            const isEditing = Boolean(editableFields[key]);
            const error = step1Errors[key];
            return (
              <div key={key} className="space-y-1.5">
                <label
                  htmlFor={`field-${key}`}
                  className="block text-sm font-semibold text-[#111827]"
                >
                  {label}
                </label>
                <div className="relative flex items-center gap-2">
                  <input
                    id={`field-${key}`}
                    type={type}
                    value={dataDiri[key]}
                    readOnly={!isEditing}
                    onChange={(e) =>
                      setDataDiri((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className={`min-h-[48px] w-full rounded-xl border px-3.5 py-2.5 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                      key === 'nik' ? 'font-mono-code' : ''
                    } ${
                      isEditing
                        ? 'border-[#1E40AF] bg-white text-[#111827]'
                        : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#374151]'
                    } ${error ? 'border-[#DC2626]' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleEditField(key)}
                    aria-label={`Edit ${label}`}
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isEditing
                        ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1E40AF]'
                    }`}
                  >
                    {isEditing ? <Check className="h-5 w-5" /> : <Pencil className="h-4 w-4" />}
                  </button>
                </div>
                {error && <p className="text-xs font-medium text-[#DC2626]">{error}</p>}
              </div>
            );
          })}

          <p className="text-xs text-[#6B7280]">
            Data tidak sesuai?{' '}
            <Link href="/bantuan" className="font-semibold text-[#1E40AF] underline">
              Perbarui di kantor desa
            </Link>
          </p>

          <button
            type="button"
            onClick={handleNextStep1}
            className="mt-2 flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1E40AF] px-5 py-3.5 text-base font-semibold text-white hover:bg-[#1E3A8A] active:scale-[0.98] transition-all"
          >
            Lanjutkan ke Detail Permohonan
          </button>
        </div>
      )}

      {/* STEP 2: DETAIL PERMOHONAN */}
      {step === 2 && (
        <div className="space-y-5">
          {service.slug === 'surat_pindah' ? (
            <>
              {/* Searchable Desa Tujuan */}
              <div className="space-y-1.5">
                <label
                  htmlFor="search-desa"
                  className="block text-sm font-semibold text-[#111827]"
                >
                  Desa Tujuan Pindah <span className="text-[#DC2626]">*</span>
                </label>
                <div className="relative">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      id="search-desa"
                      type="text"
                      placeholder="Cari nama desa atau kecamatan..."
                      value={
                        selectedVillage && !showVillageDropdown
                          ? `${selectedVillage.nama} — Kec. ${selectedVillage.kecamatan}`
                          : villageQuery
                      }
                      onFocus={() => {
                        setShowVillageDropdown(true);
                        if (selectedVillage) setVillageQuery('');
                      }}
                      onChange={(e) => {
                        setVillageQuery(e.target.value);
                        setShowVillageDropdown(true);
                      }}
                      className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 py-2.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>

                  {showVillageDropdown && (
                    <ul
                      role="listbox"
                      aria-label="Daftar Desa Tujuan"
                      className="elevation-3 absolute z-20 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-[#E5E7EB] bg-white py-1"
                    >
                      {filteredVillages.length === 0 ? (
                        <li className="px-4 py-3 text-sm text-[#6B7280]">
                          Desa tidak ditemukan.
                        </li>
                      ) : (
                        filteredVillages.map((v) => (
                          <li key={v.idDesa}>
                            <button
                              type="button"
                              onClick={() => {
                                setDesaTujuanId(v.idDesa);
                                setVillageQuery(v.nama);
                                setShowVillageDropdown(false);
                                setStep2Error('');
                              }}
                              className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left hover:bg-[#F9FAFB]"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#111827]">
                                  {v.nama}
                                </p>
                                <p className="text-xs text-[#6B7280]">
                                  Kec. {v.kecamatan}, {v.kabupaten}
                                </p>
                              </div>
                              <IntegrationBadge connected={v.terhubungDukcapil} />
                            </button>
                          </li>
                        ))
                      )}
                    </ul>
                  )}
                </div>
              </div>

              {/* EARLY WARNING INTEGRASI DUKCAPIL */}
              {selectedVillage && !selectedVillage.terhubungDukcapil && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#EA580C]/40 bg-[#EA580C]/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#9A3412]">
                        Desa tujuan belum terhubung Dukcapil
                      </p>
                      <p className="text-sm text-[#9A3412]/90">
                        Desa tujuan belum terhubung sistem. Proses akan dilanjutkan manual. Anda akan dihubungi petugas.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Alasan Pindah */}
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-[#111827]">
                  Alasan Pindah <span className="text-[#DC2626]">*</span>
                </legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {['Pekerjaan', 'Pendidikan', 'Keluarga', 'Lainnya'].map((alasan) => (
                    <label
                      key={alasan}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        alasanPindah === alasan
                          ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-[#1E40AF]'
                          : 'border-[#E5E7EB] bg-white text-[#111827]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="alasanPindah"
                        value={alasan}
                        checked={alasanPindah === alasan}
                        onChange={(e) => setAlasanPindah(e.target.value)}
                        className="h-4 w-4 accent-[#1E40AF]"
                      />
                      <span>{alasan}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Tanggal Rencana Pindah */}
              <div className="space-y-1.5">
                <label
                  htmlFor="tanggal-pindah"
                  className="block text-sm font-semibold text-[#111827]"
                >
                  Tanggal Rencana Pindah <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="tanggal-pindah"
                  type="date"
                  value={tanggalRencanaPindah}
                  onChange={(e) => setTanggalRencanaPindah(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {service.slug === 'sktm' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="penghasilan"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Perkiraan Penghasilan per Bulan <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="penghasilan"
                    type="text"
                    placeholder="Contoh: Rp 1.000.000"
                    value={detailTambahan.penghasilan}
                    onChange={(e) =>
                      setDetailTambahan((p) => ({ ...p, penghasilan: e.target.value }))
                    }
                    className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>
              )}

              {service.slug === 'surat_usaha' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="namaUsaha"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Nama & Jenis Usaha <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="namaUsaha"
                    type="text"
                    placeholder="Contoh: Warung Sembako Berkah"
                    value={detailTambahan.namaUsaha}
                    onChange={(e) =>
                      setDetailTambahan((p) => ({ ...p, namaUsaha: e.target.value }))
                    }
                    className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="keperluan"
                  className="block text-sm font-semibold text-[#111827]"
                >
                  Keperluan Pengajuan
                </label>
                <input
                  id="keperluan"
                  type="text"
                  placeholder="Contoh: Persyaratan administrasi bank / sekolah"
                  value={detailTambahan.keperluan}
                  onChange={(e) =>
                    setDetailTambahan((p) => ({ ...p, keperluan: e.target.value }))
                  }
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>
            </div>
          )}

          {/* Keterangan Tambahan */}
          <div className="space-y-1.5">
            <label
              htmlFor="keterangan-tambahan"
              className="block text-sm font-semibold text-[#111827]"
            >
              Keterangan Tambahan (Opsional)
            </label>
            <textarea
              id="keterangan-tambahan"
              rows={3}
              placeholder="Catatan tambahan untuk petugas desa..."
              value={keteranganTambahan}
              onChange={(e) => setKeteranganTambahan(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
            />
          </div>

          {step2Error && (
            <p role="alert" className="text-sm font-medium text-[#DC2626]">
              {step2Error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-[48px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-base font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={handleNextStep2}
              className="min-h-[48px] flex-[2] rounded-xl bg-[#1E40AF] px-4 py-3 text-base font-semibold text-white hover:bg-[#1E3A8A] active:scale-[0.98] transition-all"
            >
              Lanjutkan
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: UPLOAD BERKAS */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#6B7280]">
            Unggah berkas dalam format <strong className="text-[#111827]">JPG, PNG, atau PDF</strong> dengan ukuran maksimal <strong className="text-[#111827]">5 MB</strong> per file.
          </div>

          {service.dokumenWajib.map((doc) => {
            const uploaded = uploadedDocs[doc.id];
            const err = uploadErrors[doc.id];
            return (
              <div
                key={doc.id}
                className="elevation-1 rounded-2xl bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[#111827]">
                      {doc.label} <span className="text-[#DC2626]">*</span>
                    </h3>
                    <p className="text-xs text-[#6B7280]">{doc.keterangan}</p>
                  </div>
                  {uploaded && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Siap
                    </span>
                  )}
                </div>

                {uploaded ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {uploaded.previewUrl ? (
                        <img
                          src={uploaded.previewUrl}
                          alt={`Preview ${doc.label}`}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover border border-[#E5E7EB]"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1E40AF]/10 text-[#1E40AF]">
                          <FileText className="h-6 w-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#111827]">
                          {uploaded.filename}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {formatFileSize(uploaded.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveDoc(doc.id)}
                      aria-label={`Hapus ${doc.label}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#DC2626] hover:bg-[#DC2626]/10"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ) : (
                  <label className="flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#1E40AF] hover:border-[#1E40AF] hover:bg-[#1E40AF]/5 transition-colors">
                    <Upload className="h-5 w-5" />
                    <span>Pilih File (JPG / PNG / PDF)</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                      className="sr-only"
                      onChange={(e) =>
                        handleFileChange(doc.id, doc.label, e.target.files?.[0])
                      }
                    />
                  </label>
                )}

                {err && (
                  <p role="alert" className="text-xs font-medium text-[#DC2626]">
                    {err}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[48px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-base font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={handleNextStep3}
              className={`min-h-[48px] flex-[2] rounded-xl px-4 py-3 text-base font-semibold text-white transition-all ${
                allDocsUploaded
                  ? 'bg-[#1E40AF] hover:bg-[#1E3A8A] active:scale-[0.98]'
                  : 'bg-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              Lanjutkan ke Review
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW & KONFIRMASI */}
      {step === 4 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#111827]">
            Periksa kembali data sebelum mengirim
          </h2>

          {/* Summary: Layanan & Desa Tujuan */}
          <div className="elevation-1 rounded-2xl bg-white p-4 space-y-2">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setExpandedSections((p) => ({ ...p, layanan: !p.layanan }))
                }
                className="flex items-center gap-2 text-sm font-bold text-[#111827]"
              >
                <span>Jenis Layanan & Estimasi</span>
                {expandedSections.layanan ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => router.push('/ajukan')}
                className="text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                Edit
              </button>
            </div>
            {expandedSections.layanan && (
              <div className="pt-1 text-sm text-[#374151] space-y-1">
                <p className="font-semibold text-[#111827]">{service.nama}</p>
                <p className="text-xs text-[#6B7280]">Estimasi selesai: {service.estimasiHari}</p>
              </div>
            )}
          </div>

          {/* Summary: Data Diri */}
          <div className="elevation-1 rounded-2xl bg-white p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#111827]">Data Diri Pemohon</span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                Edit
              </button>
            </div>
            <div className="text-sm text-[#374151] space-y-1">
              <p><span className="text-[#6B7280]">Nama:</span> {dataDiri.nama}</p>
              <p><span className="text-[#6B7280]">NIK:</span> <span className="font-mono-code">{dataDiri.nik}</span></p>
              <p><span className="text-[#6B7280]">WhatsApp:</span> {dataDiri.noWhatsApp}</p>
              <p><span className="text-[#6B7280]">Alamat:</span> {dataDiri.alamat}</p>
            </div>
          </div>

          {/* Summary: Detail & Integrasi */}
          {service.slug === 'surat_pindah' && selectedVillage && (
            <div className="elevation-1 rounded-2xl bg-white p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#111827]">Desa Tujuan & Detail</span>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  Edit
                </button>
              </div>
              <div className="text-sm text-[#374151] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#111827]">{selectedVillage.nama}</span>
                  <IntegrationBadge connected={selectedVillage.terhubungDukcapil} />
                </div>
                <p><span className="text-[#6B7280]">Alasan Pindah:</span> {alasanPindah}</p>
                <p><span className="text-[#6B7280]">Rencana Pindah:</span> {formatTanggalIndonesia(tanggalRencanaPindah)}</p>
              </div>
            </div>
          )}

          {/* Summary: Berkas */}
          <div className="elevation-1 rounded-2xl bg-white p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#111827]">
                Berkas Terunggah ({Object.keys(uploadedDocs).length})
              </span>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                Edit
              </button>
            </div>
            <ul className="space-y-1 text-sm text-[#374151]">
              {Object.values(uploadedDocs).map((d) => (
                <li key={d.id} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  <span className="truncate">{d.label}: {d.filename}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pernyataan Kebenaran Data */}
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-5 w-5 rounded accent-[#1E40AF]"
            />
            <span className="text-sm text-[#111827]">
              Saya menyatakan data dan berkas yang diisi adalah benar dan dapat dipertanggungjawabkan.
            </span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="min-h-[48px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-base font-semibold text-[#111827]"
            >
              Kembali
            </button>
            <button
              type="button"
              disabled={!agreed || isSubmitting}
              onClick={handleSubmit}
              className={`flex min-h-[48px] flex-[2] items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-white transition-all ${
                agreed && !isSubmitting
                  ? 'bg-[#1E40AF] hover:bg-[#1E3A8A] active:scale-[0.98]'
                  : 'bg-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pengajuan'}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: HALAMAN SUKSES */}
      {step === 5 && submittedApp && (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#15803D]/15 text-[#15803D]">
            <CheckCircle2 className="h-10 w-10" strokeWidth={2} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Pengajuan Terkirim!</h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Simpan nomor pengajuan di bawah ini untuk memantau progres surat Anda.
            </p>
          </div>

          {/* Tracking Number Card */}
          <div className="elevation-2 rounded-2xl bg-white p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Nomor Pengajuan Anda
            </p>
            <p className="font-mono-code text-2xl font-bold text-[#1E40AF]">
              {submittedApp.nomorPengajuan}
            </p>
            <button
              type="button"
              onClick={handleCopyTracking}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#15803D]" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#1E40AF]" />
                  <span>Salin Nomor Pengajuan</span>
                </>
              )}
            </button>
          </div>

          {/* Summary */}
          <div className="elevation-1 rounded-2xl bg-white p-4 text-left text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Layanan</span>
              <span className="font-semibold text-[#111827]">{submittedApp.jenisSurat}</span>
            </div>
            {submittedApp.desaTujuan && (
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Desa Tujuan</span>
                <span className="font-semibold text-[#111827]">{submittedApp.desaTujuan}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Estimasi Selesai</span>
              <span className="font-semibold text-[#111827]">
                {formatTanggalIndonesia(submittedApp.estimasiSelesai)}
              </span>
            </div>
          </div>

          {!submittedApp.desaTujuanTerhubung && (
            <div
              role="alert"
              className="rounded-2xl border border-[#EA580C]/40 bg-[#EA580C]/10 p-4 text-left text-sm text-[#9A3412]"
            >
              <strong>Catatan Integrasi:</strong> Desa tujuan belum terhubung sistem Dukcapil. Proses akan dilanjutkan secara manual dan Anda akan dihubungi petugas.
            </div>
          )}

          <p className="text-xs text-[#6B7280]">
            Kami akan mengirim update (simulasi) via WhatsApp ke{' '}
            <strong className="text-[#111827]">{maskPhone(submittedApp.noWhatsApp)}</strong>.
          </p>

          <div className="space-y-3 pt-1">
            <Link
              href={`/lacak?nomor=${encodeURIComponent(submittedApp.nomorPengajuan)}`}
              className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1E40AF] px-5 py-3.5 text-base font-semibold text-white hover:bg-[#1E3A8A]"
            >
              Lacak Pengajuan Ini
            </Link>
            <Link
              href="/"
              className="flex min-h-[44px] w-full items-center justify-center text-sm font-semibold text-[#6B7280] hover:text-[#111827]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      )}
    </MobileShell>
  );
}
