'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  MessageCircle,
  Users,
  FileText,
  UserCog,
  LogOut,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import { useLacakDesa } from '@/lib/store';

export function AdminShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const { adminUser, logoutAdmin, isHydrated } = useLacakDesa();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isHydrated && !adminUser) {
      router.replace('/admin/login');
    }
  }, [isHydrated, adminUser, router]);

  if (!isHydrated || !adminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FEFEFC] text-sm text-[#6B7280]">
        Memuat portal petugas...
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: 'Daftar Pengajuan', Icon: LayoutDashboard },
    { href: '/admin/analytics', label: 'Analitik & SLA', Icon: BarChart3 },
    { href: '/admin/masyarakat', label: 'Data Masyarakat', Icon: Users },
    { href: '/admin/layanan', label: 'Jenis Layanan', Icon: FileText },
    { href: '/admin/petugas', label: 'Manajemen Petugas', Icon: UserCog },
    { href: '/admin/whatsapp-test', label: 'Tes WhatsApp', Icon: MessageCircle },
    { href: '/admin/log', label: 'Log Aktivitas', Icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[#E5E7EB] bg-white flex flex-col justify-between">
        <div className="p-4 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E40AF] text-white font-bold text-xs">
              ES
            </div>
            <div>
              <p className="text-sm font-bold text-[#111827]">E-SURAT DESA Admin</p>
              <p className="text-xs text-[#6B7280]">{adminUser.desa}</p>
            </div>
          </div>

          <nav aria-label="Navigasi Petugas" className="flex md:flex-col gap-1.5 overflow-x-auto">
            {navItems.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1E40AF]/10 text-[#1E40AF]'
                      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:block border-t border-[#E5E7EB] p-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E40AF]/10 text-[#1E40AF]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#111827]">
                {adminUser.nama}
              </p>
              <p className="truncate text-xs text-[#6B7280]">{adminUser.jabatan}</p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              <Smartphone className="h-4 w-4 text-[#1E40AF]" />
              <span>Lihat Tampilan Warga</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                router.push('/admin/login');
              }}
              className="flex min-h-[40px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/10"
            >
              <LogOut className="h-4 w-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="border-b border-[#E5E7EB] bg-white px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#111827]">{title}</h1>
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/"
              className="rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 text-xs font-semibold text-[#111827]"
            >
              Warga
            </Link>
            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                router.push('/admin/login');
              }}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#DC2626]"
            >
              Keluar
            </button>
          </div>
        </header>
        <main className="p-6 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
