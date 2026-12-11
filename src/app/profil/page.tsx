'use client';

import React from 'react';
import Link from 'next/link';
import { User, FilePlus2, ChevronRight, RotateCcw } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';
import { formatTanggalIndonesia } from '@/lib/validation';

export default function ProfilPage() {
  const { currentUser, applications, logoutCitizen } = useLacakDesa();

  if (!currentUser) {
    return (
      <MobileShell title="Profil Saya" backHref="/">
        <div className="elevation-2 rounded-2xl bg-white p-6 text-center space-y-4">
          <h2 className="text-lg font-bold text-[#111827]">Anda Belum Masuk</h2>
          <p className="text-sm text-[#6B7280]">
            Silakan masuk atau daftar akun terlebih dahulu untuk melihat profil dan riwayat permohonan Anda.
          </p>
          <div className="space-y-2.5">
            <Link
              href="/masuk"
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1E40AF] text-base font-semibold text-white"
            >
              Masuk ke Akun Saya
            </Link>
            <Link
              href="/daftar"
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-sm font-semibold text-[#111827]"
            >
              Daftar Akun Baru
            </Link>
          </div>
        </div>
      </MobileShell>
    );
  }

  const myApps = applications.filter((a) =>
    a.ownerUserId
      ? a.ownerUserId === currentUser.id
      : a.namaPemohon.toLowerCase() === currentUser.fullName.toLowerCase() ||
        a.noWhatsApp === currentUser.phone
  );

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
              <h2 className="text-lg font-bold text-[#111827]">{currentUser.fullName}</h2>
              <p className="text-xs text-[#6B7280]">WhatsApp: {currentUser.phone}</p>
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
            Riwayat Pengajuan ({myApps.length})
          </h3>

          {myApps.length === 0 ? (
            <div className="elevation-1 rounded-2xl bg-white p-6 text-center text-sm text-[#6B7280]">
              Belum ada riwayat pengajuan surat pada akun ini.
            </div>
          ) : (
            <div className="space-y-2.5">
              {myApps.map((app) => (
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
          )}
        </section>

        <div className="pt-2 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={logoutCitizen}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#DC2626]/30 bg-white px-4 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/5"
          >
            <span>Keluar dari Akun</span>
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
