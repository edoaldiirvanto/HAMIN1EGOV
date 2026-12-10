'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FilePlus2, Search, HelpCircle, User, Bell } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda', Icon: Home },
  { href: '/ajukan', label: 'Ajukan', Icon: FilePlus2 },
  { href: '/lacak', label: 'Lacak', Icon: Search },
  { href: '/bantuan', label: 'Bantuan', Icon: HelpCircle },
  { href: '/profil', label: 'Profil', Icon: User },
];

export function MobileShell({
  children,
  hideNav = false,
  title,
  backHref,
}: {
  children: React.ReactNode;
  hideNav?: boolean;
  title?: string;
  backHref?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F3F4F6]/70 flex justify-center">
      <div className="relative flex min-h-screen w-full max-w-[480px] flex-col bg-[#FEFEFC] shadow-sm md:border-x md:border-[#E5E7EB]">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E5E7EB] bg-[#FFFFFF]/95 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            {backHref ? (
              <Link
                href={backHref}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] active:scale-[0.98] transition-transform"
                aria-label="Kembali"
              >
                <span aria-hidden="true" className="text-lg font-semibold">←</span>
              </Link>
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E40AF] text-white font-bold text-xs">
                ES
              </div>
            )}
            <div>
              <h1 className="text-base font-bold text-[#111827] leading-tight">
                {title ?? 'E-SURAT DESA'}
              </h1>
              {!title && (
                <p className="text-xs text-[#6B7280]">Pelayanan Administrasi Desa Digital</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/lacak"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111827] hover:border-[#1E40AF]/40 hover:text-[#1E40AF] transition-colors"
              aria-label="Notifikasi dan Lacak"
            >
              <Bell className="h-3.5 w-3.5 text-[#1E40AF]" />
              <span className="hidden sm:inline">Notifikasi</span>
            </Link>
            <Link
              href="/profil"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111827] hover:border-[#1E40AF]/40 hover:text-[#1E40AF] transition-colors"
              aria-label="Profil Saya"
            >
              <User className="h-3.5 w-3.5 text-[#1E40AF]" />
              <span>Profil</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className={`flex-1 px-4 py-5 ${hideNav ? 'pb-8' : 'pb-24'}`}>
          {children}
        </main>

        {/* Sticky Bottom Navigation */}
        {!hideNav && (
          <nav
            aria-label="Navigasi Utama Warga"
            className="fixed bottom-0 z-30 w-full max-w-[480px] border-t border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-sm"
          >
            <div className="grid grid-cols-5">
              {NAV_ITEMS.map(({ href, label, Icon }) => {
                const isActive =
                  href === '/' ? pathname === '/' : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-[#1E40AF] font-semibold'
                        : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
