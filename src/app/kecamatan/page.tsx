'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  Clock,
  Send,
  FileCheck2,
  ArrowLeft,
} from 'lucide-react';
import { useLacakDesa } from '@/lib/store';
import { StatusBadge } from '@/components/ui/StatusBadge';

type KecamatanStage =
  | 'PENDING_DISTRICT_PROCESSING'
  | 'DISTRICT_RECEIVED'
  | 'DISTRICT_PROCESSING'
  | 'DISTRICT_COMPLETED'
  | 'PENDING_DESTINATION_VILLAGE';

export default function KecamatanDashboardPage() {
  const { applications, updateApplicationStatus, showToast } = useLacakDesa();
  const [stageMap, setStageMap] = useState<Record<string, KecamatanStage>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const skpwniApps = useMemo(
    () => applications.filter((a) => a.jenisLayanan === 'surat_pindah'),
    [applications]
  );

  const getStage = (nomor: string): KecamatanStage =>
    stageMap[nomor] ?? 'PENDING_DISTRICT_PROCESSING';

  const handleStageAction = (
    nomor: string,
    nextStage: KecamatanStage,
    label: string
  ) => {
    setStageMap((prev) => ({ ...prev, [nomor]: nextStage }));
    const note =
      notes[nomor]?.trim() ||
      `Tahap Kecamatan (${nextStage}) diselesaikan oleh Akun Kecamatan (All-in-One).`;

    if (nextStage === 'DISTRICT_PROCESSING') {
      updateApplicationStatus(nomor, 'diproses_kecamatan', note, false);
    } else if (nextStage === 'PENDING_DESTINATION_VILLAGE') {
      updateApplicationStatus(
        nomor,
        'diproses_kecamatan',
        'Berkas SKPWNI selesai di Kecamatan dan diteruskan ke Desa Tujuan.',
        false
      );
    }
    showToast(`${nomor}: ${label}`, 'success');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="border-b border-[#E5E7EB] bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF] text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#111827]">
              Dashboard Kecamatan — Pemrosesan SKPWNI (All-in-One)
            </h1>
            <p className="text-xs text-[#6B7280]">
              Kecamatan Way Sulan · Simulasi Prototype Pelayanan Administrasi
            </p>
          </div>
        </div>
        <Link
          href="/admin/login"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Keluar / Ganti Akun</span>
        </Link>
      </header>

      <main className="mx-auto max-w-6xl p-6 space-y-6">
        {/* Summary Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <span className="text-xs font-semibold uppercase text-[#6B7280]">
              Total Berkas Masuk
            </span>
            <p className="mt-2 text-2xl font-bold text-[#111827]">{skpwniApps.length}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <span className="text-xs font-semibold uppercase text-[#6B7280]">
              Menunggu Penerimaan
            </span>
            <p className="mt-2 text-2xl font-bold text-[#EA580C]">
              {
                skpwniApps.filter(
                  (a) => getStage(a.nomorPengajuan) === 'PENDING_DISTRICT_PROCESSING'
                ).length
              }
            </p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <span className="text-xs font-semibold uppercase text-[#6B7280]">
              Dalam Proses SKPWNI
            </span>
            <p className="mt-2 text-2xl font-bold text-[#1E40AF]">
              {
                skpwniApps.filter((a) =>
                  ['DISTRICT_RECEIVED', 'DISTRICT_PROCESSING'].includes(
                    getStage(a.nomorPengajuan)
                  )
                ).length
              }
            </p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <span className="text-xs font-semibold uppercase text-[#6B7280]">
              Diteruskan ke Desa Tujuan
            </span>
            <p className="mt-2 text-2xl font-bold text-[#15803D]">
              {
                skpwniApps.filter(
                  (a) => getStage(a.nomorPengajuan) === 'PENDING_DESTINATION_VILLAGE'
                ).length
              }
            </p>
          </div>
        </section>

        {/* Queue List */}
        <section className="space-y-4">
          <h2 className="text-base font-bold text-[#111827]">
            Antrean Pemrosesan SKPWNI Kecamatan
          </h2>

          {skpwniApps.map((app) => {
            const stage = getStage(app.nomorPengajuan);
            return (
              <div
                key={app.nomorPengajuan}
                className="elevation-1 rounded-2xl bg-white p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-code text-sm font-bold text-[#1E40AF]">
                        {app.nomorPengajuan}
                      </span>
                      <StatusBadge status={app.statusTerkini} />
                      <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-semibold text-[#374151]">
                        {stage}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-bold text-[#111827]">
                      {app.namaPemohon} — {app.desaAsal} → {app.desaTujuan ?? 'Desa Tujuan'}
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Catatan pemeriksaan Kecamatan (opsional)..."
                  value={notes[app.nomorPengajuan] ?? ''}
                  onChange={(e) =>
                    setNotes((p) => ({ ...p, [app.nomorPengajuan]: e.target.value }))
                  }
                  className="min-h-[42px] w-full rounded-xl border border-[#E5E7EB] px-3.5 text-sm"
                />

                <div className="flex flex-wrap gap-2.5">
                  {stage === 'PENDING_DISTRICT_PROCESSING' && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStageAction(
                          app.nomorPengajuan,
                          'DISTRICT_RECEIVED',
                          'Berkas diterima Kecamatan'
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>Terima Berkas</span>
                    </button>
                  )}

                  {stage === 'DISTRICT_RECEIVED' && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStageAction(
                          app.nomorPengajuan,
                          'DISTRICT_PROCESSING',
                          'Konfirmasi Diproses Kecamatan (SKPWNI)'
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Clock className="h-4 w-4" />
                      <span>Konfirmasi Proses SKPWNI</span>
                    </button>
                  )}

                  {stage === 'DISTRICT_PROCESSING' && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStageAction(
                          app.nomorPengajuan,
                          'DISTRICT_COMPLETED',
                          'Proses Kecamatan selesai'
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Selesaikan Proses Kecamatan</span>
                    </button>
                  )}

                  {stage === 'DISTRICT_COMPLETED' && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStageAction(
                          app.nomorPengajuan,
                          'PENDING_DESTINATION_VILLAGE',
                          'Diteruskan ke Desa Tujuan'
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Send className="h-4 w-4" />
                      <span>Teruskan ke Desa Tujuan</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
