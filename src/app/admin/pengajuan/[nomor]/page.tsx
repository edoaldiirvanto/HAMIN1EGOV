'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Printer,
  X,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { StatusBadge, IntegrationBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';
import {
  formatFileSize,
  formatTanggalIndonesia,
  formatWaktuIndonesia,
} from '@/lib/validation';
import { ApplicationStatus } from '@/types/lacakdesa';

export default function AdminDetailPengajuanPage() {
  const params = useParams();
  const nomor = decodeURIComponent((params?.nomor as string) ?? '');
  const { applications, updateApplicationStatus, showToast } = useLacakDesa();

  const app = applications.find((a) => a.nomorPengajuan === nomor);

  // Modal Peringatan Integrasi (Screen 18)
  const [showIntegrationModal, setShowIntegrationModal] = useState(false);
  const [pendingNextStatus, setPendingNextStatus] = useState<ApplicationStatus | null>(null);
  const [pendingNote, setPendingNote] = useState('');

  if (!app) {
    return (
      <AdminShell title="Detail Pengajuan">
        <div className="elevation-1 rounded-2xl bg-white p-8 text-center space-y-3">
          <p className="text-base font-bold text-[#111827]">
            Pengajuan {nomor} tidak ditemukan.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar Pengajuan</span>
          </Link>
        </div>
      </AdminShell>
    );
  }

  const triggerStatusUpdate = (nextStatus: ApplicationStatus, note: string) => {
    if (!app.desaTujuanTerhubung && nextStatus !== 'selesai') {
      setPendingNextStatus(nextStatus);
      setPendingNote(note);
      setShowIntegrationModal(true);
      return;
    }
    updateApplicationStatus(app.nomorPengajuan, nextStatus, note, false);
    showToast('Status diperbarui & notifikasi WA (simulasi) terkirim ke warga', 'success');
  };

  const confirmManualProcess = () => {
    if (!pendingNextStatus) return;
    updateApplicationStatus(
      app.nomorPengajuan,
      pendingNextStatus,
      `${pendingNote} (Dilanjutkan proses manual karena desa tujuan belum terhubung Dukcapil)`,
      true
    );
    setShowIntegrationModal(false);
    setPendingNextStatus(null);
    showToast('Proses manual dikonfirmasi & notifikasi WA (simulasi) terkirim', 'success');
  };

  return (
    <AdminShell title={`Detail ${app.nomorPengajuan}`}>
      <div className="space-y-6">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B7280] hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Pengajuan</span>
        </Link>

        {/* Top Header Card */}
        <section className="elevation-1 rounded-2xl bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-code text-lg font-bold text-[#1E40AF]">
                {app.nomorPengajuan}
              </span>
              <StatusBadge status={app.statusTerkini} />
              <IntegrationBadge connected={app.desaTujuanTerhubung} />
            </div>
            <h2 className="text-xl font-bold text-[#111827]">{app.jenisSurat}</h2>
            <p className="text-sm text-[#6B7280]">
              Diajukan pada {formatWaktuIndonesia(app.tanggalPengajuan)} · Estimasi selesai:{' '}
              {formatTanggalIndonesia(app.estimasiSelesai)}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            {app.statusTerkini !== 'selesai' && (
              <>
                {app.statusTerkini === 'baru' && (
                  <button
                    type="button"
                    onClick={() =>
                      triggerStatusUpdate(
                        'diproses_kecamatan',
                        'Berkas diverifikasi desa dan diteruskan ke Kecamatan.'
                      )
                    }
                    className="min-h-[44px] rounded-xl bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
                  >
                    Teruskan ke Kecamatan
                  </button>
                )}
                {(app.statusTerkini === 'diproses_desa' ||
                  app.statusTerkini === 'diproses_kecamatan' ||
                  app.statusTerkini === 'tertahan') && (
                  <button
                    type="button"
                    onClick={() =>
                      triggerStatusUpdate(
                        'selesai',
                        'Surat telah selesai diproses dan siap diambil.'
                      )
                    }
                    className="min-h-[44px] rounded-xl bg-[#15803D] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                  >
                    Tandai Selesai
                  </button>
                )}
              </>
            )}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Pemohon & Dokumen */}
          <div className="lg:col-span-2 space-y-6">
            <section className="elevation-1 rounded-2xl bg-white p-6 space-y-4">
              <h3 className="text-base font-bold text-[#111827]">
                Informasi Pemohon & Tujuan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#6B7280]">Nama Pemohon</span>
                  <p className="font-semibold text-[#111827]">{app.namaPemohon}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">NIK (Masked)</span>
                  <p className="font-mono-code font-semibold text-[#111827]">
                    {app.nikMasked}
                  </p>
                </div>
                <div>
                  <span className="text-[#6B7280]">No. WhatsApp (Masked)</span>
                  <p className="font-semibold text-[#111827]">{app.noWhatsAppMasked}</p>
                </div>
                <div>
                  <span className="text-[#6B7280]">Desa Asal</span>
                  <p className="font-semibold text-[#111827]">{app.desaAsal}</p>
                </div>
                {app.desaTujuan && (
                  <div>
                    <span className="text-[#6B7280]">Desa Tujuan</span>
                    <p className="font-semibold text-[#111827]">{app.desaTujuan}</p>
                  </div>
                )}
                {app.alasanPindah && (
                  <div>
                    <span className="text-[#6B7280]">Alasan Pindah</span>
                    <p className="font-semibold text-[#111827]">{app.alasanPindah}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Dokumen */}
            <section className="elevation-1 rounded-2xl bg-white p-6 space-y-3">
              <h3 className="text-base font-bold text-[#111827]">
                Dokumen Terlampir ({app.dokumen.length})
              </h3>
              <div className="space-y-2.5">
                {app.dokumen.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#1E40AF]" />
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">{doc.label}</p>
                        <p className="text-xs text-[#6B7280]">
                          {doc.filename} · {formatFileSize(doc.size)}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#15803D]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                      Terunggah
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Timeline */}
          <section className="elevation-1 rounded-2xl bg-white p-6 space-y-4">
            <h3 className="text-base font-bold text-[#111827]">Timeline Status</h3>
            <div className="space-y-4">
              {app.tahapan.map((step) => (
                <div key={step.id} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {step.status === 'selesai' ? (
                      <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
                    ) : step.status === 'tertahan' ? (
                      <AlertTriangle className="h-5 w-5 text-[#EA580C]" />
                    ) : (
                      <Clock className="h-5 w-5 text-[#9CA3AF]" />
                    )}
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-[#111827]">{step.nama}</p>
                    {step.timestamp && (
                      <p className="text-xs text-[#6B7280]">
                        {formatWaktuIndonesia(step.timestamp)}
                      </p>
                    )}
                    {step.catatan && (
                      <p className="mt-0.5 text-xs text-[#6B7280]">{step.catatan}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Screen 18: Modal Peringatan Integrasi */}
      {showIntegrationModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-integrasi-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 space-y-4 elevation-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C]/15 text-[#EA580C]">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <h3
                  id="modal-integrasi-title"
                  className="text-lg font-bold text-[#111827]"
                >
                  Peringatan Integrasi Desa Tujuan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIntegrationModal(false)}
                aria-label="Tutup modal"
                className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F4F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 p-3.5 text-sm text-[#9A3412] space-y-1.5">
              <p className="font-semibold">
                {app.desaTujuan} berstatus Belum Terhubung Dukcapil.
              </p>
              <p>
                Sistem tidak dapat mengirim data SKPWNI secara otomatis ke desa tujuan. Anda perlu mencetak surat pengantar manual dan menghubungi warga melalui WhatsApp.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowIntegrationModal(false)}
                className="min-h-[44px] flex-1 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmManualProcess}
                className="flex min-h-[44px] flex-[2] items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                <Printer className="h-4 w-4" />
                <span>Lanjutkan & Cetak Manual</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
