'use client';

import React, { useState } from 'react';
import { MessageCircle, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';

const TEST_MESSAGE = `Halo, ini adalah pesan pengujian dari E-SURAT DESA.

Saya sedang melakukan demonstrasi fitur komunikasi WhatsApp pada aplikasi pelayanan administrasi desa digital.

Jika pesan ini diterima, berarti fitur Click to WhatsApp berhasil membuka percakapan dengan nomor tujuan pengujian.

Terima kasih.`;

export default function AdminWhatsAppTestPage() {
  const [logs, setLogs] = useState<{ time: string; action: string; status: string }[]>([]);

  const handleClickToWhatsApp = () => {
    setLogs((prev) => [
      {
        time: new Date().toLocaleTimeString('id-ID'),
        action: 'Membuka Click to WhatsApp (+62857••••6253)',
        status: 'DIBUKA DI BROWSER (Belum dikonfirmasi terkirim)',
      },
      ...prev,
    ]);
    window.open(
      `https://wa.me/6285709646253?text=${encodeURIComponent(TEST_MESSAGE)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <AdminShell title="Pengujian Integrasi WhatsApp">
      <div className="space-y-6 max-w-3xl">
        <section className="elevation-1 rounded-2xl bg-white p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#075E54]/10 text-[#075E54]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#111827]">
                  Status WhatsApp Cloud API
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Nomor tujuan pengujian: <strong className="font-mono-code">+62857••••6253</strong>
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-3 py-1 text-xs font-semibold text-[#EA580C]">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>BELUM DIKONFIGURASI</span>
            </span>
          </div>

          <p className="text-sm text-[#6B7280]">
            Kredensial resmi WhatsApp Cloud API (<code className="font-mono-code">WHATSAPP_ACCESS_TOKEN</code>) belum diisi. Gunakan tombol di bawah untuk menguji alur <strong>Click to WhatsApp</strong> ke nomor tujuan pengujian.
          </p>

          <button
            type="button"
            onClick={handleClickToWhatsApp}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#075E54] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Tes Kirim WhatsApp</span>
          </button>
        </section>

        <section className="elevation-1 rounded-2xl bg-white p-6 space-y-3">
          <h3 className="text-base font-bold text-[#111827]">Riwayat Pengujian</h3>
          {logs.length === 0 ? (
            <p className="text-sm text-[#6B7280]">Belum ada pengujian dilakukan pada sesi ini.</p>
          ) : (
            <div className="space-y-2">
              {logs.map((l, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#111827]">{l.action}</p>
                    <p className="text-xs text-[#6B7280]">{l.time}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                    <CheckCircle2 className="h-4 w-4" />
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
