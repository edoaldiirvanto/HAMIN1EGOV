'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LogIn, Loader2 } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { useLacakDesa } from '@/lib/store';
import { validateWhatsApp } from '@/lib/validation';

export default function MasukWargaPage() {
  const { loginCitizen, showToast } = useLacakDesa();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneCheck = validateWhatsApp(phone);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error!);
      return;
    }
    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter.');
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      loginCitizen({
        id: `cit-${Date.now()}`,
        fullName: 'Warga Terdaftar',
        phone: phone.trim(),
        role: 'CITIZEN',
      });
      setLoading(false);
      showToast('Berhasil masuk ke akun E-SURAT DESA', 'success');
      router.push('/');
    }, 400);
  };

  return (
    <MobileShell title="Masuk ke Akun Anda" backHref="/" hideNav>
      <div className="space-y-5">
        <div className="rounded-xl border border-[#1E40AF]/20 bg-[#1E40AF]/5 p-3.5 text-sm text-[#1E3A8A]">
          Masukkan nomor WhatsApp dan kata sandi yang sudah Anda daftarkan.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-phone" className="block text-sm font-semibold text-[#111827]">
              Nomor WhatsApp
            </label>
            <input
              id="login-phone"
              type="tel"
              placeholder="Contoh: 081234567890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base"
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
                className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-3.5 pr-12 text-base"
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
      </div>
    </MobileShell>
  );
}
