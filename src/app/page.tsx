'use client';

import React from 'react';
import Link from 'next/link';
import {
  FilePlus2,
  Search,
  ArrowRight,
  Clock,
  Truck,
  Home,
  HeartHandshake,
  Store,
  Baby,
  FileText,
  Type,
} from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { StatusBadge, IntegrationBadge } from '@/components/ui/StatusBadge';
import { useLacakDesa } from '@/lib/store';
import { SERVICES } from '@/data/seed';
import { formatTanggalIndonesia } from '@/lib/validation';

const ICON_MAP: Record<string, React.ElementType> = {
  Truck,
  Home,
  HeartHandshake,
  Store,
  Baby,
  FileText,
};

export default function BerandaPage() {
  const { applications, profile, largeText, toggleLargeText } = useLacakDesa();
  const latestApp = applications[0];
  const popularServices = SERVICES.filter((s) => s.populer);

  return (
    <MobileShell>
      <div className="space-y-6">
        {/* Greeting & Accessibility */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[#6B7280]">
              Selamat datang, {profile.nama}
            </p>
            <h2 className="mt-0.5 text-2xl font-bold text-[#111827]">
              Urus surat desa dari rumah
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              largeText
                ? 'border-[#1E40AF] bg-[#1E40AF]/10 text-[#1E40AF]'
                : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111827]'
            }`}
            title="Perbesar ukuran teks untuk kenyamanan membaca"
          >
            <Type className="h-4 w-4" />
            <span>{largeText ? 'Teks Besar' : 'Teks'}</span>
          </button>
        </div>

        {/* Hero Action Card — Submission-first */}
        <section className="elevation-2 rounded-2xl bg-[#FFFFFF] p-5">
          <p className="text-sm text-[#6B7280]">
            Ajukan surat keterangan tanpa antre, lengkapi berkas dari HP, dan pantau prosesnya secara transparan.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Link
              href="/ajukan"
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1E40AF] px-5 py-3.5 text-base font-semibold text-white hover:bg-[#1E3A8A] active:scale-[0.98] transition-all"
            >
              <FilePlus2 className="h-5 w-5" strokeWidth={1.75} />
              <span>Ajukan Surat Baru</span>
            </Link>
            <Link
              href="/lacak"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-base font-semibold text-[#111827] hover:bg-[#F9FAFB] active:scale-[0.98] transition-all"
            >
              <Search className="h-5 w-5 text-[#1E40AF]" strokeWidth={1.75} />
              <span>Lacak Pengajuan</span>
            </Link>
            <Link
              href="/daftar"
              className="flex min-h-[44px] w-full items-center justify-center text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              Belum punya akun? Daftar Akun Baru
            </Link>
          </div>
        </section>

        {/* Pengajuan Terakhir (only if history exists) */}
        {latestApp && (
          <section aria-labelledby="heading-terakhir" className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 id="heading-terakhir" className="text-lg font-bold text-[#111827]">
                Pengajuan Terakhir
              </h3>
              <Link
                href="/profil"
                className="text-sm font-semibold text-[#1E40AF] hover:underline"
              >
                Lihat Semua
              </Link>
            </div>

            <Link
              href={`/lacak?nomor=${encodeURIComponent(latestApp.nomorPengajuan)}`}
              className="elevation-2 block rounded-2xl bg-white p-4 hover:border-[#1E40AF]/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-code text-sm font-semibold text-[#1E40AF]">
                    {latestApp.nomorPengajuan}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-[#111827]">
                    {latestApp.jenisSurat}
                  </h4>
                </div>
                <StatusBadge status={latestApp.statusTerkini} />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Estimasi: {formatTanggalIndonesia(latestApp.estimasiSelesai)}
                </span>
                {latestApp.desaTujuan && (
                  <IntegrationBadge connected={latestApp.desaTujuanTerhubung} />
                )}
              </div>

              <div className="mt-3 flex items-center justify-end gap-1 text-sm font-semibold text-[#1E40AF]">
                <span>Pantau Progres</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </section>
        )}

        {/* Layanan Populer (Horizontal Scroll) */}
        <section aria-labelledby="heading-populer" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 id="heading-populer" className="text-lg font-bold text-[#111827]">
              Layanan Populer
            </h3>
            <Link
              href="/ajukan"
              className="text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              Semua (6)
            </Link>
          </div>

          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 snap-x">
            {popularServices.map((service) => {
              const Icon = ICON_MAP[service.ikon] ?? FileText;
              return (
                <Link
                  key={service.slug}
                  href={`/ajukan/${service.slug}`}
                  className="elevation-1 flex min-w-[200px] snap-start flex-col justify-between rounded-2xl bg-white p-4 hover:border-[#1E40AF]/50 active:scale-[0.98] transition-all"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF]/10 text-[#1E40AF]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="mt-3 text-base font-bold text-[#111827]">
                      {service.namaSingkat}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-[#6B7280]">
                      {service.deskripsi}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs font-medium text-[#1E40AF]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{service.estimasiHari}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </MobileShell>
  );
}
