'use client';

import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, Circle, Link2, Unlink } from 'lucide-react';
import { ApplicationStatus } from '@/types/lacakdesa';

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const config: Record<
    ApplicationStatus,
    { label: string; bg: string; text: string; Icon: React.ElementType }
  > = {
    selesai: {
      label: 'Selesai',
      bg: 'bg-[#15803D]/10 border-[#15803D]/25',
      text: 'text-[#15803D]',
      Icon: CheckCircle2,
    },
    diproses_desa: {
      label: 'Diproses',
      bg: 'bg-[#1E40AF]/10 border-[#1E40AF]/25',
      text: 'text-[#1E40AF]',
      Icon: Clock,
    },
    diproses_kecamatan: {
      label: 'Diproses',
      bg: 'bg-[#1E40AF]/10 border-[#1E40AF]/25',
      text: 'text-[#1E40AF]',
      Icon: Clock,
    },
    tertahan: {
      label: 'Tertahan',
      bg: 'bg-[#EA580C]/10 border-[#EA580C]/25',
      text: 'text-[#EA580C]',
      Icon: AlertTriangle,
    },
    baru: {
      label: 'Menunggu',
      bg: 'bg-[#9CA3AF]/15 border-[#9CA3AF]/30',
      text: 'text-[#4B5563]',
      Icon: Circle,
    },
  };

  const { label, bg, text, Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${bg} ${text}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
      <span>{label}</span>
    </span>
  );
}

export function IntegrationBadge({ connected }: { connected: boolean }) {
  if (connected) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-[#15803D]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D] whitespace-nowrap">
        <Link2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        <span>Terhubung</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-2.5 py-1 text-xs font-semibold text-[#EA580C] whitespace-nowrap">
      <Unlink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
      <span>Belum Terhubung</span>
    </span>
  );
}
