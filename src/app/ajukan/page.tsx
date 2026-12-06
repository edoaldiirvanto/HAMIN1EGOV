'use client';

import React from 'react';
import Link from 'next/link';
import {
  Truck,
  Home,
  HeartHandshake,
  Store,
  Baby,
  FileText,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { SERVICES } from '@/data/seed';

const ICON_MAP: Record<string, React.ElementType> = {
  Truck,
  Home,
  HeartHandshake,
  Store,
  Baby,
  FileText,
};

export default function PilihLayananPage() {
  return (
    <MobileShell title="Pilih Layanan" backHref="/">
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Pilih jenis surat yang ingin Anda urus
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Setiap layanan dilengkapi daftar berkas wajib dan estimasi waktu penyelesaian.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.ikon] ?? FileText;
            return (
              <Link
                key={service.slug}
                href={`/ajukan/${service.slug}`}
                className="elevation-2 flex min-h-[112px] items-start gap-3.5 rounded-2xl bg-white p-4 hover:border-[#1E40AF]/50 active:scale-[0.98] transition-all"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E40AF]/10 text-[#1E40AF]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-[#111827] leading-snug">
                      {service.namaSingkat}
                    </h3>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#6B7280]" />
                  </div>
                  <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                    {service.deskripsi}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#111827]">
                    <Clock className="h-3.5 w-3.5 text-[#1E40AF]" />
                    <span>{service.estimasiHari}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </MobileShell>
  );
}
