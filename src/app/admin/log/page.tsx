'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useLacakDesa } from '@/lib/store';
import { formatWaktuIndonesia } from '@/lib/validation';

export default function AdminLogPage() {
  const { logs } = useLacakDesa();
  const [query, setQuery] = useState('');
  const [aksiFilter, setAksiFilter] = useState('semua');

  const filteredLogs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return logs.filter((log) => {
      const matchQuery =
        !q ||
        log.nomorPengajuan.toLowerCase().includes(q) ||
        log.namaPemohon.toLowerCase().includes(q) ||
        log.catatan.toLowerCase().includes(q);
      const matchAksi = aksiFilter === 'semua' || log.aksi === aksiFilter;
      return matchQuery && matchAksi;
    });
  }, [logs, query, aksiFilter]);

  const aksiOptions = [
    'semua',
    'Pengajuan Baru',
    'Verifikasi Desa',
    'Teruskan ke Kecamatan',
    'Proses Manual',
    'Tandai Tertahan',
    'Selesai',
    'Unggah Berkas Tambahan',
  ];

  return (
    <AdminShell title="Log Aktivitas">
      <div className="space-y-5">
        <div className="elevation-1 rounded-2xl bg-white p-4 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              placeholder="Cari nomor pengajuan, pemohon, atau catatan..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[#E5E7EB] pl-10 pr-4 text-sm focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <select
            value={aksiFilter}
            onChange={(e) => setAksiFilter(e.target.value)}
            aria-label="Filter jenis aksi"
            className="min-h-[44px] rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-sm font-medium text-[#111827] focus:border-[#1E40AF] focus:outline-none"
          >
            {aksiOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'semua' ? 'Semua Aksi' : opt}
              </option>
            ))}
          </select>
        </div>

        <div className="elevation-1 overflow-hidden rounded-2xl bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                <tr>
                  <th className="px-4 py-3.5">Waktu</th>
                  <th className="px-4 py-3.5">No. Pengajuan</th>
                  <th className="px-4 py-3.5">Pemohon</th>
                  <th className="px-4 py-3.5">Aksi</th>
                  <th className="px-4 py-3.5">Petugas</th>
                  <th className="px-4 py-3.5">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F9FAFB]">
                    <td className="px-4 py-3.5 text-xs text-[#6B7280] whitespace-nowrap">
                      {formatWaktuIndonesia(log.waktu)}
                    </td>
                    <td className="px-4 py-3.5 font-mono-code font-semibold text-[#1E40AF] whitespace-nowrap">
                      {log.nomorPengajuan}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#111827]">
                      {log.namaPemohon}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-[#1E40AF]/10 px-2.5 py-1 text-xs font-semibold text-[#1E40AF] whitespace-nowrap">
                        {log.aksi}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[#374151]">{log.petugas}</td>
                    <td className="px-4 py-3.5 text-[#6B7280]">{log.catatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
