'use client';

import React from 'react';
import Link from 'next/link';
import { User, FilePlus2, ChevronRight, RotateCcw } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';
import { formatTanggalIndonesia } from '@/lib/validation';

export default function ProfilPage() {
  const { profile, applications, resetDemoData } = useLacakDesa();

  return (
    <MobileShell title="Profil & Riwayat" backHref="/">
      <div className="space-y-5">
        {/* Profile Card */}
        <section className="elevation-2 rounded-2xl bg-white p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1E40AF]/10 text-[#1E40AF]">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#111827]">{profile.nama}</h2>
              <p className="font-mono-code text-sm text-[#6B7280]">{profile.nikMasked}</p>
              <p className="text-xs text-[#6B7280]">{profile.noWhatsAppMasked} · {profile.desaAsal}</p>
            </div>
          </div>
        </section>

        {/* CTA Ajukan Surat Baru */}
        <Link
          href="/ajukan"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-3 text-base font-semibold text-white hover:bg-[#1E3A8A]"
        >
          <FilePlus2 className="h-5 w-5" />
          <span>Ajukan Surat Baru</span>
        </Link>

        {/* Riwayat Pengajuan */}
        <section className="space-y-3">
          <h3 className="text-base font-bold text-[#111827]">
            Riwayat Pengajuan ({applications.length})
          </h3>

          <div className="space-y-2.5">
            {applications.map((app) => (
              <Link
                key={app.nomorPengajuan}
                href={`/lacak?nomor=${encodeURIComponent(app.nomorPengajuan)}`}
                className="elevation-1 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 hover:border-[#1E40AF]/40"
              >
                <div className="min-w-0 space-y-1">
                  <span className="font-mono-code text-xs font-semibold text-[#1E40AF]">
                    {app.nomorPengajuan}
                  </span>
                  <h4 className="truncate text-sm font-bold text-[#111827]">
                    {app.jenisSurat}
                  </h4>
                  <p className="text-xs text-[#6B7280]">
                    {formatTanggalIndonesia(app.tanggalPengajuan)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusBadge status={app.statusTerkini} />
                  <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Reset Demo Data Helper */}
        <div className="pt-2 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={resetDemoData}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#6B7280] hover:text-[#111827]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Data Demo ke Kondisi Awal</span>
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
