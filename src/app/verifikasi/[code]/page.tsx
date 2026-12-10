'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle, ShieldCheck, ArrowLeft } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';

interface VerifiedDoc {
  documentNumber: string;
  serviceName: string;
  issuingInstance: string;
  issuedAt: string;
  status: string;
  revoked: boolean;
  certifiedElectronicSignature: boolean;
}

export default function VerifikasiDokumenPage() {
  const params = useParams();
  const code = decodeURIComponent((params?.code as string) ?? '');
  const [doc, setDoc] = useState<VerifiedDoc | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/api/v1/verify/${encodeURIComponent(code)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Dokumen tidak ditemukan');
        const json = await res.json();
        if (active) setDoc(json.data);
      })
      .catch(() => {
        if (active) setError('Dokumen tidak ditemukan atau kode verifikasi tidak valid.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [code]);

  return (
    <MobileShell title="Verifikasi Dokumen" backHref="/" hideNav>
      <div className="space-y-5">
        {loading ? (
          <div className="elevation-1 rounded-2xl bg-white p-6 text-center text-sm text-[#6B7280]">
            Memeriksa keabsahan dokumen...
          </div>
        ) : error || !doc ? (
          <div className="elevation-1 rounded-2xl border-[#DC2626]/30 bg-white p-6 text-center space-y-3">
            <AlertTriangle className="mx-auto h-10 w-10 text-[#DC2626]" />
            <h2 className="text-lg font-bold text-[#111827]">Dokumen Tidak Terdaftar</h2>
            <p className="text-sm text-[#6B7280]">{error}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        ) : (
          <div className="elevation-2 rounded-2xl bg-white p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D]/15 text-[#15803D]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#111827]">Tercatat di Sistem</h2>
                <p className="font-mono-code text-xs font-semibold text-[#1E40AF]">
                  {doc.documentNumber}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#E5E7EB] pt-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Jenis Dokumen</span>
                <span className="font-semibold text-[#111827] text-right">{doc.serviceName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Instansi Penerbit</span>
                <span className="font-semibold text-[#111827] text-right">{doc.issuingInstance}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Status</span>
                <span className="font-semibold text-[#15803D]">{doc.status}</span>
              </div>
            </div>

            {!doc.certifiedElectronicSignature && (
              <div className="rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 p-3 text-xs text-[#9A3412] flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Verifikasi internal sistem E-SURAT DESA (belum menggunakan TTE tersertifikasi).
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
