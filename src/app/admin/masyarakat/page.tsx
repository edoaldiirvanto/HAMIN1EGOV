'use client';

import React, { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { DEMO_CITIZENS_10 } from '@/data/demo-citizens';

export default function AdminMasyarakatPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return DEMO_CITIZENS_10;
    return DEMO_CITIZENS_10.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.village.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AdminShell title="Data Masyarakat Terdaftar">
      <div className="space-y-5">
        <div className="elevation-1 rounded-2xl bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#1E40AF]" />
            <div>
              <p className="text-sm font-bold text-[#111827]">
                Daftar Masyarakat ({filtered.length})
              </p>
              <p className="text-xs text-[#6B7280]">
                Data NIK & WhatsApp disamarkan · Label: DATA DEMO
              </p>
            </div>
          </div>

          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              placeholder="Cari nama atau desa..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[#E5E7EB] pl-10 pr-4 text-sm"
            />
          </div>
        </div>

        <div className="elevation-1 overflow-hidden rounded-2xl bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase text-[#6B7280]">
                <tr>
                  <th className="px-4 py-3.5">Nama Lengkap</th>
                  <th className="px-4 py-3.5">NIK (Masked)</th>
                  <th className="px-4 py-3.5">Wilayah</th>
                  <th className="px-4 py-3.5">Status Akun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F9FAFB]">
                    <td className="px-4 py-3.5 font-semibold text-[#111827]">{c.fullName}</td>
                    <td className="px-4 py-3.5 font-mono-code text-xs text-[#6B7280]">
                      {c.nikMasked}
                    </td>
                    <td className="px-4 py-3.5 text-[#374151]">
                      {c.village}, Kec. {c.district}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-[#15803D]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                        Aktif (Demo)
                      </span>
                    </td>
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
