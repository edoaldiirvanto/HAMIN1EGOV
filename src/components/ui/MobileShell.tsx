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
    <div className="min-h-screen bg-[#FEFEFC] flex flex-col">
      {/* Top Bar — Full width on desktop, compact on mobile */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            {backHref ? (
              <Link
                href={backHref}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] active:scale-[0.98] transition-transform"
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

          {/* Desktop Top Navigation */}
          {!hideNav && (
            <nav aria-label="Navigasi Desktop" className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(({ href, label }) => {
                const isActive =
                  href === '/' ? pathname === '/' : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#1E40AF]/10 text-[#1E40AF]'
                        : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
          )}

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
        </div>
      </header>

      {/* Main Content — Responsive container */}
      <main className={`mx-auto w-full max-w-5xl flex-1 px-4 py-6 ${hideNav ? 'pb-10' : 'pb-24 md:pb-10'}`}>
        {children}
      </main>

      {/* Mobile Sticky Bottom Navigation */}
      {!hideNav && (
        <nav
          aria-label="Navigasi Utama Warga"
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-sm md:hidden"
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
  );
}
