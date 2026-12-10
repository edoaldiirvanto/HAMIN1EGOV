'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Download,
  Building2,
  FileSpreadsheet,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useLacakDesa } from '@/lib/store';
import { SERVICES, VILLAGES } from '@/data/seed';

export default function AdminAnalyticsPage() {
  const { applications, showToast } = useLacakDesa();
  const [serviceFilter, setServiceFilter] = useState('semua');

  const filtered = useMemo(() => {
    if (serviceFilter === 'semua') return applications;
    return applications.filter((a) => a.jenisLayanan === serviceFilter);
  }, [applications, serviceFilter]);

  const kpi = useMemo(() => {
    const total = filtered.length;
    const selesai = filtered.filter((a) => a.statusTerkini === 'selesai').length;
    const tertahan = filtered.filter((a) => a.statusTerkini === 'tertahan').length;
    const diproses = total - selesai - tertahan;
    const completionRate = total > 0 ? Math.round((selesai / total) * 100) : 0;

    return { total, selesai, tertahan, diproses, completionRate };
  }, [filtered]);

  const serviceBreakdown = useMemo(() => {
    return SERVICES.map((s) => {
      const count = filtered.filter((a) => a.jenisLayanan === s.slug).length;
      const pct = kpi.total > 0 ? Math.round((count / kpi.total) * 100) : 0;
      return { ...s, count, pct };
    });
  }, [filtered, kpi.total]);

  const handleExportCsv = () => {
    const header = 'Nomor Pengajuan,Jenis Layanan,Pemohon,NIK (Masked),Status,Desa Tujuan';
    const rows = filtered.map((a) =>
      [
        a.nomorPengajuan,
        `"${a.jenisSurat}"`,
        `"${a.namaPemohon}"`,
        a.nikMasked,
        a.statusTerkini,
        `"${a.desaTujuan ?? a.desaAsal}"`,
      ].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-esurat-desa-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Laporan CSV berhasil diunduh', 'success');
  };

  return (
    <AdminShell title="Analitik, SLA & Laporan — Provinsi Lampung">
      <div className="space-y-6">
        {/* Top Toolbar */}
        <div className="elevation-1 rounded-2xl bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Building2 className="h-5 w-5 text-[#1E40AF]" />
            <div>
              <p className="text-sm font-bold text-[#111827]">
                Monitoring Pelayanan Administrasi Desa
              </p>
              <p className="text-xs text-[#6B7280]">
                Provinsi Lampung · {VILLAGES.length} Desa Terdaftar
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              aria-label="Filter jenis layanan"
              className="min-h-[44px] rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-sm font-medium text-[#111827]"
            >
              <option value="semua">Semua Layanan (6)</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.namaSingkat}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
            >
              <Download className="h-4 w-4" />
              <span>Export Laporan (CSV/Excel)</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase">Total Pengajuan</span>
              <BarChart3 className="h-4 w-4 text-[#1E40AF]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#111827]">{kpi.total}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase">Sedang Diproses</span>
              <Clock className="h-4 w-4 text-[#1E40AF]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1E40AF]">{kpi.diproses}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase">Tertahan / SLA</span>
              <AlertTriangle className="h-4 w-4 text-[#EA580C]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#EA580C]">{kpi.tertahan}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase">Tingkat Selesai</span>
              <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#15803D]">
              {kpi.completionRate}%
            </p>
          </div>
        </section>

        {/* Service Distribution Chart */}
        <section className="elevation-1 rounded-2xl bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#111827]">
              Distribusi Pengajuan per Jenis Layanan
            </h2>
            <FileSpreadsheet className="h-4 w-4 text-[#6B7280]" />
          </div>

          <div className="space-y-3">
            {serviceBreakdown.map((item) => (
              <div key={item.slug} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-[#111827]">{item.namaSingkat}</span>
                  <span className="font-semibold text-[#6B7280]">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="h-full rounded-full bg-[#1E40AF] transition-all duration-300"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
