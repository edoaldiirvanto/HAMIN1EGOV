'use client';

import React from 'react';
import Link from 'next/link';
import {
  FilePlus2,
  Search,
  Clock,
  Truck,
  Home,
  HeartHandshake,
  Store,
  Baby,
  FileText,
  UserPlus,
  LogIn,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  LogOut,
} from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { StatusBadge } from '@/components/ui/StatusBadge';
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

export default function HomePage() {
  const { currentUser, applications, logoutCitizen } = useLacakDesa();

  // PUBLIC LANDING PAGE (Unauthenticated Visitor)
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#FEFEFC] text-[#111827] flex flex-col">
        {/* Public Header */}
        <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF] text-white font-bold text-sm">
                ES
              </div>
              <div>
                <p className="text-base font-bold text-[#111827] leading-tight">E-SURAT DESA</p>
                <p className="text-xs text-[#6B7280]">Pelayanan Administrasi Desa Digital</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/masuk"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
              >
                <LogIn className="h-4 w-4 text-[#1E40AF]" />
                <span>Masuk</span>
              </Link>
              <Link
                href="/daftar"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1E40AF] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
              >
                <UserPlus className="h-4 w-4" />
                <span className="hidden sm:inline">Daftar Akun</span>
                <span className="sm:hidden">Daftar</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <section className="mx-auto max-w-5xl px-4 py-10 md:py-16">
            <div className="elevation-2 rounded-3xl bg-white p-6 md:p-10 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1E40AF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1E40AF]">
                <ShieldCheck className="h-4 w-4" />
                <span>Pelayanan Administrasi Desa Digital · Provinsi Lampung</span>
              </div>

              <h1 className="text-2xl md:text-4xl font-bold text-[#111827] leading-tight">
                Urus Surat Desa Kini Lebih Mudah, Tanpa Harus Bolak-Balik ke Kantor Desa.
              </h1>

              <p className="max-w-2xl text-base text-[#6B7280] leading-relaxed">
                Ajukan permohonan surat, lengkapi dokumen, dan pantau proses pelayanan secara online melalui E-SURAT DESA.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/daftar"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#1E3A8A]"
                >
                  <UserPlus className="h-5 w-5" />
                  <span>Daftar Akun Baru</span>
                </Link>
                <Link
                  href="/masuk"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3.5 text-base font-semibold text-[#111827] hover:bg-[#F9FAFB]"
                >
                  <LogIn className="h-5 w-5 text-[#1E40AF]" />
                  <span>Masuk ke Akun Saya</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Cara Menggunakan Aplikasi (4 Langkah) */}
          <section className="mx-auto max-w-5xl px-4 py-8 space-y-5">
            <h2 className="text-xl font-bold text-[#111827]">
              Cara Menggunakan E-SURAT DESA
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '1', title: 'Daftar atau Masuk', desc: 'Buat akun baru dengan nomor WhatsApp aktif atau masuk ke akun Anda.' },
                { step: '2', title: 'Pilih Jenis Surat', desc: 'Pilih salah satu dari 6 layanan administrasi desa yang tersedia.' },
                { step: '3', title: 'Lengkapi Formulir & Berkas', desc: 'Isi data permohonan dan unggah foto/PDF dokumen persyaratan.' },
                { step: '4', title: 'Pantau Hingga Selesai', desc: 'Lacak progres surat Anda secara transparan hingga siap diambil.' },
              ].map((item) => (
                <div key={item.step} className="elevation-1 rounded-2xl bg-white p-5 space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E40AF] text-sm font-bold text-white">
                    {item.step}
                  </div>
                  <h3 className="text-base font-bold text-[#111827]">{item.title}</h3>
                  <p className="text-sm text-[#6B7280]">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 6 Jenis Layanan */}
          <section className="mx-auto max-w-5xl px-4 py-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">Layanan Administrasi Desa</h2>
              <p className="text-sm text-[#6B7280]">
                Silakan masuk atau daftar akun terlebih dahulu untuk mengajukan permohonan surat.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES.map((s) => {
                const Icon = ICON_MAP[s.ikon] ?? FileText;
                return (
                  <Link
                    key={s.slug}
                    href="/masuk"
                    className="elevation-1 flex flex-col justify-between rounded-2xl bg-white p-5 hover:border-[#1E40AF]/50 transition-colors"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF]/10 text-[#1E40AF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-base font-bold text-[#111827]">{s.namaSingkat}</h3>
                      <p className="mt-1 text-sm text-[#6B7280]">{s.deskripsi}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#1E40AF]">
                      <span>Estimasi: {s.estimasiHari}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Pelacakan & Bantuan */}
          <section className="mx-auto max-w-5xl px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/lacak"
              className="elevation-1 flex items-center justify-between rounded-2xl bg-white p-5 hover:border-[#1E40AF]/50"
            >
              <div className="flex items-center gap-3.5">
                <Search className="h-6 w-6 text-[#1E40AF]" />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">Lacak Permohonan</h3>
                  <p className="text-sm text-[#6B7280]">Cek status surat dengan nomor pengajuan.</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#6B7280]" />
            </Link>

            <Link
              href="/bantuan"
              className="elevation-1 flex items-center justify-between rounded-2xl bg-white p-5 hover:border-[#1E40AF]/50"
            >
              <div className="flex items-center gap-3.5">
                <HelpCircle className="h-6 w-6 text-[#1E40AF]" />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">Pusat Bantuan & FAQ</h3>
                  <p className="text-sm text-[#6B7280]">Panduan penggunaan dan tanya jawab.</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#6B7280]" />
            </Link>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-[#E5E7EB] bg-white py-6">
          <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
            <p>© {new Date().getFullYear()} E-SURAT DESA — Pelayanan Administrasi Desa Digital.</p>
            <div className="flex items-center gap-4">
              <Link href="/bantuan" className="hover:text-[#111827]">Bantuan</Link>
              <Link href="/admin/login" className="hover:text-[#111827]">Portal Petugas</Link>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // AUTHENTICATED CITIZEN DASHBOARD
  const myApps = applications.filter((a) =>
    a.ownerUserId
      ? a.ownerUserId === currentUser.id
      : a.namaPemohon.toLowerCase() === currentUser.fullName.toLowerCase() ||
        a.noWhatsApp === currentUser.phone
  );

  return (
    <MobileShell>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[#6B7280]">Selamat datang,</p>
            <h2 className="text-2xl font-bold text-[#111827]">{currentUser.fullName}</h2>
          </div>
          <button
            type="button"
            onClick={logoutCitizen}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/5"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>

        {myApps.length === 0 ? (
          /* Empty State for New Authenticated Citizen */
          <section className="elevation-2 rounded-2xl bg-white p-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E40AF]/10 text-[#1E40AF]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-[#111827]">Belum ada pengajuan surat</h3>
              <p className="text-sm text-[#6B7280]">
                Anda bisa mulai mengajukan layanan administrasi desa secara online dari HP.
              </p>
            </div>
            <div className="space-y-2.5 pt-1">
              <Link
                href="/ajukan"
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-3 text-base font-semibold text-white hover:bg-[#1E3A8A]"
              >
                <FilePlus2 className="h-5 w-5" />
                <span>Ajukan Surat Pertama</span>
              </Link>
              <Link
                href="/bantuan"
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827]"
              >
                Pelajari Cara Mengajukan Surat
              </Link>
            </div>
          </section>
        ) : (
          /* Authenticated Citizen with Existing Applications */
          <>
            <Link
              href="/ajukan"
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-3 text-base font-semibold text-white hover:bg-[#1E3A8A]"
            >
              <FilePlus2 className="h-5 w-5" />
              <span>Ajukan Surat Baru</span>
            </Link>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-[#111827]">
                Permohonan Saya ({myApps.length})
              </h3>
              {myApps.map((app) => (
                <Link
                  key={app.nomorPengajuan}
                  href={`/lacak?nomor=${encodeURIComponent(app.nomorPengajuan)}`}
                  className="elevation-1 block rounded-2xl bg-white p-4 hover:border-[#1E40AF]/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-code text-xs font-semibold text-[#1E40AF]">
                        {app.nomorPengajuan}
                      </span>
                      <h4 className="mt-0.5 text-base font-bold text-[#111827]">
                        {app.jenisSurat}
                      </h4>
                    </div>
                    <StatusBadge status={app.statusTerkini} />
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-xs text-[#6B7280]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Estimasi: {formatTanggalIndonesia(app.estimasiSelesai)}</span>
                  </p>
                </Link>
              ))}
            </section>
          </>
        )}
      </div>
    </MobileShell>
  );
}
