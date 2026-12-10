'use client';

import React, { useMemo, useState } from 'react';
import { Search, ChevronDown, MessageCircle } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { FAQ_ITEMS } from '@/data/seed';

export default function BantuanPage() {
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <MobileShell title="Bantuan & FAQ" backHref="/">
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">
            Ada yang bisa kami bantu?
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Temukan jawaban seputar pengajuan surat dan pelacakan status.
          </p>
        </div>

        {/* Search FAQ */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="search"
            placeholder="Cari pertanyaan..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari FAQ"
            className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
          />
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-2.5">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center text-sm text-[#6B7280]">
              Pertanyaan tidak ditemukan. Silakan hubungi Admin Desa di bawah.
            </div>
          ) : (
            filteredFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="elevation-1 overflow-hidden rounded-2xl bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 p-4 text-left text-sm font-bold text-[#111827] hover:bg-[#F9FAFB]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6B7280] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm text-[#374151] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact Admin via WhatsApp */}
        <div className="elevation-2 rounded-2xl bg-white p-4 space-y-3">
          <h3 className="text-base font-bold text-[#111827]">
            Masih butuh bantuan langsung?
          </h3>
          <p className="text-sm text-[#6B7280]">
            Operator Desa Karang Pucung siap membantu pada hari kerja (08.00–15.00 WIB).
          </p>
          <a
            href="https://wa.me/6281234561234?text=Halo%20Admin%20E-SURAT%20DESA%2C%20saya%20butuh%20bantuan%20terkait%20pengajuan%20surat."
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#075E54] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Hubungi Admin Desa via WhatsApp</span>
          </a>
        </div>
      </div>
    </MobileShell>
  );
}
