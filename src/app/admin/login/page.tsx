'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Loader2, ArrowLeft } from 'lucide-react';
import { useLacakDesa } from '@/lib/store';
import { DEMO_ADMIN_CREDENTIALS } from '@/data/seed';

export default function AdminLoginPage() {
  const { loginAdmin, showToast } = useLacakDesa();
  const router = useRouter();

  const [username, setUsername] = useState(DEMO_ADMIN_CREDENTIALS.username);
  const [password, setPassword] = useState(DEMO_ADMIN_CREDENTIALS.password);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Nama pengguna dan kata sandi wajib diisi.');
      return;
    }
    setError('');
    setLoading(true);

    setTimeout(() => {
      const res = loginAdmin(username, password);
      setLoading(false);
      if (!res.ok) {
        setError(res.error ?? 'Login gagal.');
        return;
      }
      showToast('Berhasil masuk sebagai Petugas Desa', 'success');
      router.push('/admin');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B7280] hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda Warga</span>
        </Link>

        <div className="elevation-2 rounded-2xl bg-white p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E40AF] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#111827]">
                Portal Petugas E-SURAT DESA
              </h1>
              <p className="text-xs text-[#6B7280]">
                Pelayanan Administrasi Desa Digital · Desa Karang Pucung
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-username"
                className="block text-sm font-semibold text-[#111827]"
              >
                Nama Pengguna
              </label>
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] px-3.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-[#111827]"
              >
                Kata Sandi
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] px-3.5 text-base text-[#111827] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/5 p-3 text-sm font-medium text-[#DC2626]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-3 text-base font-semibold text-white hover:bg-[#1E3A8A] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>{loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}</span>
            </button>
          </form>

          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs text-[#6B7280] space-y-2.5">
            <div>
              <p className="font-semibold text-[#111827]">Kredensial Demo Desa Asal:</p>
              <p className="mt-0.5">
                Username: <code className="font-mono-code font-semibold">andi.petugas</code> · Password:{' '}
                <code className="font-mono-code font-semibold">lacakdesa2025</code>
              </p>
            </div>
            <div className="border-t border-[#E5E7EB] pt-2.5">
              <p className="font-semibold text-[#111827] mb-1.5">
                Akses Cepat Role Lain (Mode Demo):
              </p>
              <button
                type="button"
                onClick={async () => {
                  const res = await fetch('/api/v1/auth/demo-login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ accountType: 'DISTRICT_ADMIN' }),
                  });
                  if (res.ok) {
                    showToast('Masuk sebagai Kecamatan — Pemrosesan SKPWNI', 'success');
                    router.push('/kecamatan');
                  }
                }}
                className="w-full min-h-[40px] rounded-xl bg-[#1E40AF]/10 px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-[#1E40AF]/20"
              >
                Kecamatan — Pemrosesan SKPWNI (All-in-One)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
