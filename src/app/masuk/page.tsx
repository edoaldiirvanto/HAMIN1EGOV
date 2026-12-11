'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Eye,
  EyeOff,
  LogIn,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  ArrowLeft,
  Building2,
} from 'lucide-react';
import { useLacakDesa } from '@/lib/store';
import { validateWhatsApp } from '@/lib/validation';

export default function MasukWargaPage() {
  const { loginCitizen, loginAdmin, showToast } = useLacakDesa();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<'ADMIN_DESA' | 'CITIZEN' | 'DISTRICT_ADMIN' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !password) {
      setError('Nama lengkap/nomor WhatsApp dan kata sandi wajib diisi.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: phone.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? 'Nama/nomor WhatsApp atau kata sandi tidak sesuai.');
        return;
      }
      loginCitizen({
        id: json.user.id,
        fullName: json.user.fullName,
        phone: json.user.username,
        role: 'CITIZEN',
      });
      showToast('Berhasil masuk ke akun E-SURAT DESA', 'success');
      router.push('/');
    } catch {
      setError('Gagal terhubung ke server autentikasi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (accountType: 'ADMIN_DESA' | 'CITIZEN' | 'DISTRICT_ADMIN') => {
    setError('');
    setDemoLoading(accountType);
    try {
      const res = await fetch('/api/v1/auth/demo-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountType }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? 'Login demo tidak tersedia.');
        return;
      }

      if (accountType === 'ADMIN_DESA') {
        loginAdmin('andi.petugas', 'lacakdesa2025');
        showToast('Masuk sebagai Admin Desa (Demo)', 'success');
        router.push('/admin');
      } else if (accountType === 'DISTRICT_ADMIN') {
        showToast('Masuk sebagai Kecamatan (Demo)', 'success');
        router.push('/kecamatan');
      } else {
        loginCitizen({
          id: json.user.id,
          fullName: json.user.fullName,
          phone: '081234561234',
          role: 'CITIZEN',
        });
        showToast('Masuk sebagai Masyarakat (Demo)', 'success');
        router.push('/');
      }
    } catch {
      setError('Gagal terhubung ke server autentikasi.');
    } finally {
      setDemoLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFEFC] flex flex-col">
      {/* Clean Header (No notification, profile, or petugas) */}
      <header className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E40AF] text-white font-bold text-xs">
              ES
            </div>
            <div>
              <p className="text-base font-bold text-[#111827] leading-tight">E-SURAT DESA</p>
              <p className="text-xs text-[#6B7280]">Pelayanan Administrasi Desa Digital</p>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </Link>
        </div>
      </header>

      {/* Two-Column Desktop / Single-Column Mobile */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 lg:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Branding & Benefits */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1E40AF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1E40AF]">
              <ShieldCheck className="h-4 w-4" />
              <span>Pelayanan Administrasi Desa Digital</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] leading-tight">
              Pelayanan Desa Kini Lebih Mudah dan Transparan.
            </h1>

            <p className="text-base text-[#6B7280] leading-relaxed">
              Akses layanan surat menyurat desa secara online dari rumah tanpa harus antre di kantor desa.
            </p>

            <ul className="hidden lg:space-y-3 lg:block pt-2">
              {[
                'Pengajuan surat secara online dari HP atau komputer',
                'Pantau proses pelayanan secara real-time',
                'Informasi persyaratan dan status lebih transparan',
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm font-medium text-[#111827]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15803D]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Login Form + Demo Mode */}
          <div className="elevation-2 rounded-3xl bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">Selamat Datang Kembali</h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Masuk untuk mengakses layanan administrasi desa.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-phone" className="block text-sm font-semibold text-[#111827]">
                  Nama Lengkap atau Nomor WhatsApp
                </label>
                <input
                  id="login-phone"
                  type="text"
                  placeholder="Contoh: Budi Santoso atau 081234567890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="login-pass" className="block text-sm font-semibold text-[#111827]">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    id="login-pass"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan kata sandi"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-3.5 pr-12 text-base focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#6B7280] hover:text-[#111827]"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#374151]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#1E40AF]"
                />
                <span>Ingat saya di perangkat ini</span>
              </label>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#DC2626]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] text-base font-semibold text-white hover:bg-[#1E3A8A]"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
                <span>Masuk</span>
              </button>
            </form>

            <p className="text-center text-sm text-[#6B7280]">
              Belum punya akun?{' '}
              <Link href="/daftar" className="font-semibold text-[#1E40AF] hover:underline">
                Daftar Akun Baru
              </Link>
            </p>

            {/* Coba Akun Demo */}
            <div className="border-t border-[#E5E7EB] pt-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] text-center">
                Coba Akun Demo (Presentasi)
              </p>
              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={demoLoading !== null}
                  onClick={() => handleDemoLogin('CITIZEN')}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-xs font-semibold text-[#111827] hover:border-[#1E40AF] hover:text-[#1E40AF]"
                >
                  {demoLoading === 'CITIZEN' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UserCheck className="h-4 w-4 text-[#1E40AF]" />
                  )}
                  <span>Login sebagai Masyarakat Demo</span>
                </button>
                <button
                  type="button"
                  disabled={demoLoading !== null}
                  onClick={() => handleDemoLogin('ADMIN_DESA')}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-xs font-semibold text-[#111827] hover:border-[#1E40AF] hover:text-[#1E40AF]"
                >
                  {demoLoading === 'ADMIN_DESA' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-4 w-4 text-[#1E40AF]" />
                  )}
                  <span>Login sebagai Admin Desa Demo</span>
                </button>
                <button
                  type="button"
                  disabled={demoLoading !== null}
                  onClick={() => handleDemoLogin('DISTRICT_ADMIN')}
                  className="flex min-h-[44px] w-full flex-col items-center justify-center gap-0.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-xs font-semibold text-[#111827] hover:border-[#1E40AF] hover:text-[#1E40AF]"
                >
                  <span className="flex items-center gap-2">
                    {demoLoading === 'DISTRICT_ADMIN' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Building2 className="h-4 w-4 text-[#1E40AF]" />
                    )}
                    <span>Login sebagai Kecamatan Demo</span>
                  </span>
                  <span className="text-[11px] font-normal text-[#6B7280]">
                    Akses petugas Kecamatan untuk memproses permohonan dan SKPWNI.
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
