'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Circle,
  MessageCircle,
  Upload,
  X,
  ChevronRight,
  KeyRound,
} from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { StatusBadge, IntegrationBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';
import { DEMO_OTP_CODE } from '@/data/seed';
import {
  formatTanggalIndonesia,
  formatWaktuIndonesia,
  validateNIK,
  validateUploadFile,
} from '@/lib/validation';
import { Application, ApplicationStep } from '@/types/lacakdesa';

function LacakContent() {
  const searchParams = useSearchParams();
  const initialNomor = searchParams.get('nomor') ?? '';

  const { applications, notifications, uploadAdditionalDocument, showToast } = useLacakDesa();

  const [mode, setMode] = useState<'nomor' | 'nik'>('nomor');
  const [queryNomor, setQueryNomor] = useState(initialNomor || 'LD-20250115-0042');
  const [queryNik, setQueryNik] = useState('');
  const [searchError, setSearchError] = useState('');
  const [selectedNomor, setSelectedNomor] = useState<string | null>(initialNomor || null);

  // OTP Modal State
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  // Bottom Sheet State
  const [activeStep, setActiveStep] = useState<ApplicationStep | null>(null);

  // WhatsApp Preview Modal
  const [showWaPreview, setShowWaPreview] = useState(false);

  const selectedApp = useMemo<Application | null>(() => {
    if (!selectedNomor) return null;
    return (
      applications.find(
        (a) => a.nomorPengajuan.toLowerCase() === selectedNomor.toLowerCase()
      ) ?? null
    );
  }, [applications, selectedNomor]);

  const handleSearchNomor = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = queryNomor.trim();
    if (!cleaned) {
      setSearchError('Masukkan nomor pengajuan terlebih dahulu.');
      return;
    }
    const found = applications.find(
      (a) => a.nomorPengajuan.toLowerCase() === cleaned.toLowerCase()
    );
    if (!found) {
      setSelectedNomor(null);
      setSearchError(
        'Nomor pengajuan tidak ditemukan. Periksa kembali atau hubungi desa.'
      );
      return;
    }
    setSearchError('');
    setSelectedNomor(found.nomorPengajuan);
  };

  const handleSearchNik = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNIK(queryNik);
    if (!check.valid) {
      setSearchError(check.error!);
      return;
    }
    setSearchError('');
    setOtpInput('');
    setOtpError('');
    setShowOtpModal(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== DEMO_OTP_CODE) {
      setOtpError('Kode OTP salah. Gunakan kode simulasi: 123456');
      return;
    }
    const found = applications.find((a) => a.nik === queryNik.trim());
    setShowOtpModal(false);
    if (!found) {
      setSelectedNomor(null);
      setSearchError('Tidak ada pengajuan ditemukan untuk NIK tersebut.');
      return;
    }
    setSelectedNomor(found.nomorPengajuan);
    showToast('Verifikasi OTP berhasil', 'success');
  };

  const handleAdditionalUpload = (file?: File) => {
    if (!file || !selectedApp) return;
    const check = validateUploadFile({
      name: file.name,
      type: file.type,
      size: file.size,
    });
    if (!check.valid) {
      showToast(check.error!, 'error');
      return;
    }
    uploadAdditionalDocument(selectedApp.nomorPengajuan, {
      id: `doc-add-${Date.now()}`,
      jenis: 'berkas_tambahan',
      label: 'Berkas Tambahan',
      filename: file.name,
      size: file.size,
      mimeType: file.type,
      uploadedAt: new Date().toISOString(),
    });
    showToast('Berkas tambahan berhasil diunggah & diteruskan ke petugas', 'success');
  };

  const appNotifs = selectedApp
    ? notifications.filter((n) => n.idPengajuan === selectedApp.nomorPengajuan)
    : [];

  const completedSteps = selectedApp
    ? selectedApp.tahapan.filter((t) => t.status === 'selesai').length
    : 0;

  return (
    <MobileShell title="Lacak Pengajuan" backHref="/">
      <div className="space-y-5">
        {/* Search Mode Tabs */}
        <div className="grid grid-cols-2 rounded-xl bg-[#F3F4F6] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('nomor');
              setSearchError('');
            }}
            className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
              mode === 'nomor'
                ? 'bg-white text-[#1E40AF] shadow-xs'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Nomor Pengajuan
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('nik');
              setSearchError('');
            }}
            className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
              mode === 'nik'
                ? 'bg-white text-[#1E40AF] shadow-xs'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Lacak dengan NIK
          </button>
        </div>

        {/* Search Form */}
        {mode === 'nomor' ? (
          <form onSubmit={handleSearchNomor} className="space-y-2.5">
            <label
              htmlFor="input-nomor"
              className="block text-sm font-semibold text-[#111827]"
            >
              Masukkan Nomor Pengajuan
            </label>
            <div className="flex gap-2">
              <input
                id="input-nomor"
                type="text"
                placeholder="Contoh: LD-20250115-0042"
                value={queryNomor}
                onChange={(e) => setQueryNomor(e.target.value)}
                className="font-mono-code min-h-[48px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
              <button
                type="submit"
                aria-label="Cari Pengajuan"
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
              >
                <Search className="h-4 w-4" />
                <span>Lacak</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-xs text-[#6B7280]">Contoh cepat:</span>
              {['LD-20250115-0042', 'LD-20250114-0038', 'LD-20250113-0029'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setQueryNomor(sample)}
                  className="font-mono-code rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-xs text-[#1E40AF] hover:bg-[#1E40AF]/5"
                >
                  {sample}
                </button>
              ))}
            </div>
          </form>
        ) : (
          <form onSubmit={handleSearchNik} className="space-y-2.5">
            <label
              htmlFor="input-nik"
              className="block text-sm font-semibold text-[#111827]"
            >
              Masukkan 16 Digit NIK Anda
            </label>
            <div className="flex gap-2">
              <input
                id="input-nik"
                type="text"
                inputMode="numeric"
                maxLength={16}
                placeholder="1802012345671234"
                value={queryNik}
                onChange={(e) => setQueryNik(e.target.value)}
                className="font-mono-code min-h-[48px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
              <button
                type="submit"
                className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#1E40AF] px-4 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
              >
                Kirim OTP
              </button>
            </div>
            <p className="text-xs text-[#6B7280]">
              Demo NIK: <span className="font-mono-code font-semibold">1802012345671234</span> · OTP simulasi: <span className="font-mono-code font-semibold">123456</span>
            </p>
          </form>
        )}

        {/* Search Error */}
        {searchError && (
          <div
            role="alert"
            className="rounded-2xl border border-[#DC2626]/30 bg-[#DC2626]/5 p-4 text-sm text-[#991B1B] space-y-2"
          >
            <p className="font-medium">{searchError}</p>
            <Link
              href="/bantuan"
              className="inline-block text-xs font-semibold text-[#1E40AF] underline"
            >
              Butuh bantuan? Hubungi Admin Desa
            </Link>
          </div>
        )}

        {/* Tracking Result */}
        {selectedApp && (
          <div className="space-y-4">
            {/* Summary Card */}
            <section className="elevation-2 rounded-2xl bg-white p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-code text-sm font-bold text-[#1E40AF]">
                    {selectedApp.nomorPengajuan}
                  </span>
                  <h2 className="mt-0.5 text-lg font-bold text-[#111827]">
                    {selectedApp.jenisSurat}
                  </h2>
                </div>
                <StatusBadge status={selectedApp.statusTerkini} />
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3 text-xs">
                <div>
                  <span className="text-[#6B7280]">Pemohon</span>
                  <p className="font-semibold text-[#111827]">{selectedApp.namaPemohon}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Estimasi Selesai</span>
                  <p className="font-semibold text-[#111827]">
                    {formatTanggalIndonesia(selectedApp.estimasiSelesai)}
                  </p>
                </div>
              </div>

              {selectedApp.desaTujuan && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3 text-xs">
                  <span className="text-[#6B7280]">
                    Tujuan: <strong className="text-[#111827]">{selectedApp.desaTujuan}</strong>
                  </span>
                  <IntegrationBadge connected={selectedApp.desaTujuanTerhubung} />
                </div>
              )}

              {/* Progress summary */}
              <div className="pt-1">
                <div className="flex justify-between text-xs font-semibold text-[#6B7280] mb-1.5">
                  <span>Tahap {completedSteps} dari {selectedApp.tahapan.length}</span>
                  <span>{Math.round((completedSteps / selectedApp.tahapan.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <div
                    className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                    style={{
                      width: `${(completedSteps / selectedApp.tahapan.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </section>

            {/* Screen 9: Status Khusus Tertahan */}
            {selectedApp.statusTerkini === 'tertahan' && (
              <section
                role="alert"
                className="rounded-2xl border border-[#EA580C]/40 bg-[#EA580C]/10 p-4 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#9A3412]">
                      {selectedApp.alasanTertahan === 'berkas_kurang'
                        ? 'Pengajuan Tertahan: Berkas Perlu Dilengkapi'
                        : 'Pengajuan Tertahan: Desa Tujuan Belum Terhubung'}
                    </h3>
                    <p className="text-sm text-[#9A3412]/90">
                      {selectedApp.catatanTertahan}
                    </p>
                  </div>
                </div>

                {selectedApp.alasanTertahan === 'berkas_kurang' ? (
                  <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]">
                    <Upload className="h-4 w-4" />
                    <span>Unggah Berkas Tambahan</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="sr-only"
                      onChange={(e) => handleAdditionalUpload(e.target.files?.[0])}
                    />
                  </label>
                ) : (
                  <Link
                    href="/bantuan"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Hubungi Admin Desa</span>
                  </Link>
                )}
              </section>
            )}

            {/* 5-Stage Stepper */}
            <section className="elevation-2 rounded-2xl bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#111827]">
                  Tahapan Proses
                </h3>
                <span className="text-xs text-[#6B7280]">Ketuk tahap untuk detail</span>
              </div>

              <div className="space-y-1">
                {selectedApp.tahapan.map((step, idx) => {
                  const isLast = idx === selectedApp.tahapan.length - 1;
                  const iconConfig = {
                    selesai: {
                      bg: 'bg-[#15803D] text-white',
                      Icon: CheckCircle2,
                    },
                    berjalan: {
                      bg: 'bg-[#1E40AF] text-white animate-step-pulse',
                      Icon: Clock,
                    },
                    tertahan: {
                      bg: 'bg-[#EA580C] text-white',
                      Icon: AlertTriangle,
                    },
                    belum: {
                      bg: 'bg-[#E5E7EB] text-[#6B7280]',
                      Icon: Circle,
                    },
                  }[step.status];

                  const StepIcon = iconConfig.Icon;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(step)}
                      className="flex w-full items-start gap-3 rounded-xl p-2 text-left hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconConfig.bg}`}
                        >
                          <StepIcon className="h-4 w-4" strokeWidth={2} />
                        </div>
                        {!isLast && (
                          <div className="my-1 h-6 w-0.5 bg-[#E5E7EB]" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#111827]">
                            {step.nama}
                          </p>
                          <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                        </div>
                        {step.timestamp && (
                          <p className="text-xs text-[#6B7280]">
                            {formatWaktuIndonesia(step.timestamp)}
                          </p>
                        )}
                        {!step.timestamp && step.estimasi && (
                          <p className="text-xs text-[#1E40AF]">
                            Estimasi: {step.estimasi}
                          </p>
                        )}
                        {step.catatan && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">
                            {step.catatan}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* WhatsApp Preview CTA */}
            <button
              type="button"
              onClick={() => setShowWaPreview(true)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#075E54]/30 bg-[#DCF8C6]/50 px-4 py-3 text-sm font-semibold text-[#075E54] hover:bg-[#DCF8C6]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Lihat Preview Notifikasi WhatsApp ({appNotifs.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* OTP Modal (Simulasi) */}
      {showOtpModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="otp-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-[#1E40AF]" />
                <h3 id="otp-title" className="text-base font-bold text-[#111827]">
                  Verifikasi OTP (Simulasi)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOtpModal(false)}
                aria-label="Tutup"
                className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F4F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-[#6B7280]">
              Masukkan 6 digit kode OTP simulasi. Gunakan kode:{' '}
              <strong className="font-mono-code text-[#111827]">123456</strong>
            </p>
            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                className="font-mono-code min-h-[48px] w-full rounded-xl border border-[#E5E7EB] px-4 text-center text-xl font-bold tracking-widest focus:border-[#1E40AF] focus:outline-none"
              />
              {otpError && (
                <p className="text-xs font-medium text-[#DC2626]">{otpError}</p>
              )}
              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[#1E40AF] text-base font-semibold text-white hover:bg-[#1E3A8A]"
              >
                Verifikasi
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Screen 10: Detail Tahapan — Bottom Sheet */}
      {activeStep && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
          onClick={() => setActiveStep(null)}
        >
          <div
            className="w-full max-w-[480px] rounded-t-[24px] bg-white p-5 pb-8 space-y-4 elevation-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto h-1.5 w-12 rounded-full bg-[#E5E7EB]" />
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Detail Tahapan {activeStep.id}
                </p>
                <h3 id="sheet-title" className="text-lg font-bold text-[#111827]">
                  {activeStep.nama}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(null)}
                aria-label="Tutup detail"
                className="rounded-xl p-2 text-[#6B7280] hover:bg-[#F3F4F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5 rounded-2xl bg-[#F9FAFB] p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Status</span>
                <span className="font-semibold capitalize text-[#111827]">
                  {activeStep.status}
                </span>
              </div>
              {activeStep.timestamp && (
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Waktu</span>
                  <span className="font-medium text-[#111827]">
                    {formatWaktuIndonesia(activeStep.timestamp)}
                  </span>
                </div>
              )}
              {activeStep.petugas && (
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Petugas</span>
                  <span className="font-medium text-[#111827]">{activeStep.petugas}</span>
                </div>
              )}
              {activeStep.estimasi && (
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Estimasi</span>
                  <span className="font-medium text-[#1E40AF]">{activeStep.estimasi}</span>
                </div>
              )}
              {activeStep.catatan && (
                <div className="border-t border-[#E5E7EB] pt-2">
                  <span className="text-xs text-[#6B7280]">Catatan:</span>
                  <p className="mt-0.5 text-[#111827]">{activeStep.catatan}</p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveStep(null)}
              className="min-h-[48px] w-full rounded-xl bg-[#1E40AF] text-base font-semibold text-white"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Screen 11: Notifikasi WhatsApp Preview */}
      {showWaPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-[440px] overflow-hidden rounded-2xl bg-[#ECE5DD] elevation-3">
            {/* WhatsApp Header */}
            <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
              <div>
                <h3 id="wa-title" className="text-base font-bold">
                  E-SURAT DESA Bot
                </h3>
                <p className="text-xs text-white/80">
                  Simulasi Preview Notifikasi WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWaPreview(false)}
                aria-label="Tutup preview WhatsApp"
                className="rounded-lg p-1.5 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Bubbles */}
            <div className="max-h-80 space-y-3 overflow-y-auto p-4">
              {appNotifs.length === 0 ? (
                <p className="text-center text-sm text-[#6B7280]">
                  Belum ada riwayat notifikasi untuk pengajuan ini.
                </p>
              ) : (
                appNotifs.map((n) => (
                  <div
                    key={n.id}
                    className="ml-auto max-w-[90%] rounded-xl rounded-tr-none bg-[#DCF8C6] p-3 text-sm text-[#111827] shadow-xs"
                  >
                    <p className="leading-relaxed">{n.pesan}</p>
                    <p className="mt-1 text-right text-[11px] text-[#6B7280]">
                      {formatWaktuIndonesia(n.terkirimPada)}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#E5E7EB] bg-white p-3 flex items-center justify-between gap-2">
              <span className="text-xs text-[#6B7280]">
                Mode Simulasi (bukan WA API asli)
              </span>
              <a
                href={`https://wa.me/6285709646253?text=${encodeURIComponent(
                  `Halo Admin E-SURAT DESA, saya ingin menanyakan perkembangan permohonan surat saya.\n\nNomor Pelacakan: ${selectedApp?.nomorPengajuan ?? '-'}\nJenis Permohonan: ${selectedApp?.jenisSurat ?? '-'}\nNama Pemohon: ${selectedApp?.namaPemohon ?? '-'}\nStatus: ${selectedApp?.statusTerkini ?? '-'}\n\nMohon informasi lebih lanjut mengenai perkembangan permohonan tersebut. Terima kasih.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#075E54] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Buka di WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </MobileShell>
  );
}

export default function LacakPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-sm">Memuat...</div>}>
      <LacakContent />
    </Suspense>
  );
}
