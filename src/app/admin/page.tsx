'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  FileText,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Inbox,
  ArrowUpDown,
} from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { StatusBadge, IntegrationBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';

type FilterStatus = 'semua' | 'baru' | 'diproses' | 'tertahan' | 'selesai';

export default function AdminDashboardPage() {
  const { applications } = useLacakDesa();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('semua');
  const [sortAsc, setSortAsc] = useState(false);

  const summary = useMemo(() => {
    return {
      total: applications.length,
      diproses: applications.filter(
        (a) =>
          a.statusTerkini === 'baru' ||
          a.statusTerkini === 'diproses_desa' ||
          a.statusTerkini === 'diproses_kecamatan'
      ).length,
      tertahan: applications.filter((a) => a.statusTerkini === 'tertahan').length,
      selesai: applications.filter((a) => a.statusTerkini === 'selesai').length,
    };
  }, [applications]);

  const filteredApps = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = applications.filter((app) => {
      const matchesSearch =
        !q ||
        app.nomorPengajuan.toLowerCase().includes(q) ||
        app.namaPemohon.toLowerCase().includes(q) ||
        app.jenisSurat.toLowerCase().includes(q);

      let matchesStatus = true;
      if (statusFilter === 'baru') matchesStatus = app.statusTerkini === 'baru';
      else if (statusFilter === 'diproses')
        matchesStatus =
          app.statusTerkini === 'diproses_desa' ||
          app.statusTerkini === 'diproses_kecamatan';
      else if (statusFilter === 'tertahan')
        matchesStatus = app.statusTerkini === 'tertahan';
      else if (statusFilter === 'selesai')
        matchesStatus = app.statusTerkini === 'selesai';

      return matchesSearch && matchesStatus;
    });

    return [...list].sort((a, b) => {
      const tA = new Date(a.tanggalPengajuan).getTime();
      const tB = new Date(b.tanggalPengajuan).getTime();
      return sortAsc ? tA - tB : tB - tA;
    });
  }, [applications, searchQuery, statusFilter, sortAsc]);

  const filterTabs: { key: FilterStatus; label: string }[] = [
    { key: 'semua', label: 'Semua' },
    { key: 'baru', label: 'Baru' },
    { key: 'diproses', label: 'Diproses' },
    { key: 'tertahan', label: 'Tertahan' },
    { key: 'selesai', label: 'Selesai' },
  ];

  return (
    <AdminShell title="Dashboard Daftar Pengajuan">
      <div className="space-y-6">
        {/* Summary Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase tracking-wider">Total</span>
              <FileText className="h-4 w-4 text-[#1E40AF]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#111827]">{summary.total}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase tracking-wider">Diproses</span>
              <Clock className="h-4 w-4 text-[#1E40AF]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1E40AF]">{summary.diproses}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase tracking-wider">Tertahan</span>
              <AlertTriangle className="h-4 w-4 text-[#EA580C]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#EA580C]">{summary.tertahan}</p>
          </div>
          <div className="elevation-1 rounded-2xl bg-white p-4">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span className="text-xs font-semibold uppercase tracking-wider">Selesai</span>
              <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#15803D]">{summary.selesai}</p>
          </div>
        </section>

        {/* Search & Filter Toolbar */}
        <section className="elevation-1 rounded-2xl bg-white p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              placeholder="Cari nama pemohon atau nomor pengajuan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari pengajuan"
              className="min-h-[44px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === tab.key
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setSortAsc((p) => !p)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              <span>{sortAsc ? 'Terlama' : 'Terbaru'}</span>
            </button>
          </div>
        </section>

        {/* Table or Empty State (Screen 16) */}
        {filteredApps.length === 0 ? (
          <section className="elevation-1 rounded-2xl bg-white p-12 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280]">
              <Inbox className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-[#111827]">
              Belum ada pengajuan yang sesuai
            </h2>
            <p className="mx-auto max-w-md text-sm text-[#6B7280]">
              Tidak ditemukan pengajuan untuk filter atau kata kunci saat ini. Coba ubah filter status atau bersihkan kolom pencarian.
            </p>
            {(searchQuery || statusFilter !== 'semua') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('semua');
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#1E40AF] hover:bg-[#F9FAFB]"
              >
                Reset Filter
              </button>
            )}
          </section>
        ) : (
          <section className="elevation-1 overflow-hidden rounded-2xl bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  <tr>
                    <th className="px-4 py-3.5">No. Pengajuan</th>
                    <th className="px-4 py-3.5">Jenis Surat</th>
                    <th className="px-4 py-3.5">Pemohon</th>
                    <th className="px-4 py-3.5">Desa Tujuan</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Integrasi</th>
                    <th className="px-4 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {filteredApps.map((app) => (
                    <tr key={app.nomorPengajuan} className="hover:bg-[#F9FAFB]">
                      <td className="px-4 py-3.5 font-mono-code font-semibold text-[#1E40AF] whitespace-nowrap">
                        {app.nomorPengajuan}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#111827]">
                        {app.jenisSurat}
                      </td>
                      <td className="px-4 py-3.5 text-[#111827]">
                        <div>{app.namaPemohon}</div>
                        <div className="font-mono-code text-xs text-[#6B7280]">
                          {app.nikMasked}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#374151]">
                        {app.desaTujuan ?? app.desaAsal}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={app.statusTerkini} />
                      </td>
                      <td className="px-4 py-3.5">
                        <IntegrationBadge connected={app.desaTujuanTerhubung} />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          href={`/admin/pengajuan/${encodeURIComponent(app.nomorPengajuan)}`}
                          className="inline-flex min-h-[36px] items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF] hover:bg-[#1E40AF]/5"
                        >
                          Detail
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </AdminShell>
  );
}
