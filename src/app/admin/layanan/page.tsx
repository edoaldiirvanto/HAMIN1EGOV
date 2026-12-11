'use client';

import React, { useState } from 'react';
import { FileText, Clock, CheckCircle2 } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { SERVICES } from '@/data/seed';
import { useLacakDesa } from '@/lib/store';

export default function AdminLayananPage() {
  const { showToast } = useLacakDesa();
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SERVICES.map((s) => [s.slug, true]))
  );

  const toggleService = (slug: string, name: string) => {
    setActiveMap((prev) => {
      const next = !prev[slug];
      showToast(
        `Layanan ${name} ${next ? 'diaktifkan' : 'dinonaktifkan'}`,
        'info'
      );
      return { ...prev, [slug]: next };
    });
  };

  return (
    <AdminShell title="Manajemen Jenis Layanan">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((s) => {
          const isActive = activeMap[s.slug];
          return (
            <div key={s.slug} className="elevation-1 rounded-2xl bg-white p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF]/10 text-[#1E40AF]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">{s.nama}</h2>
                    <p className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Estimasi: {s.estimasiHari}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleService(s.slug, s.namaSingkat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isActive
                      ? 'bg-[#15803D]/10 text-[#15803D]'
                      : 'bg-[#9CA3AF]/20 text-[#4B5563]'
                  }`}
                >
                  {isActive ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              <p className="text-sm text-[#6B7280]">{s.deskripsi}</p>

              <div className="border-t border-[#E5E7EB] pt-3">
                <p className="text-xs font-semibold text-[#111827] mb-1.5">
                  Persyaratan Wajib ({s.dokumenWajib.length}):
                </p>
                <ul className="space-y-1 text-xs text-[#6B7280]">
                  {s.dokumenWajib.map((d) => (
                    <li key={d.id} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                      <span>{d.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}
