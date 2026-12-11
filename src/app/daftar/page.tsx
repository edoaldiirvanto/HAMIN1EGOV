'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageCircle, Loader2, Eye, EyeOff, Check, X } from 'lucide-react';
import { MobileShell } from '@/components/ui/MobileShell';
import { VILLAGES } from '@/data/seed';
import { useLacakDesa } from '@/lib/store';
import { evaluatePasswordStrength } from '@/lib/password-strength';

export default function DaftarWargaPage() {
  const { loginCitizen, showToast } = useLacakDesa();
  const [step, setStep] = useState<'form' | 'otp' | 'done'>('form');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [villageId, setVillageId] = useState(VILLAGES[0].idDesa);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const pwEval = evaluatePasswordStrength(password);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [normalizedPhone, setNormalizedPhone] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !password) {
      setError('Mohon lengkapi nama, nomor WhatsApp, dan kata sandi.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak sama.');
      return;
    }
    if (!agreed) {
      setError('Silakan setujui syarat penggunaan dan kebijakan privasi.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, phone, password, villageId, whatsappOptIn: true }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? 'Pendaftaran gagal.');
        return;
      }
      setNormalizedPhone(json.phoneNormalized);
      setChallengeToken(json.challengeToken ?? '');
      setDevOtpHint(json.devOtp ?? null);
      setStep('otp');
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: normalizedPhone, otp: otpInput, challengeToken }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? 'Kode OTP salah.');
        return;
      }
      loginCitizen({
        id: `cit-${Date.now()}`,
        fullName: fullName.trim(),
        phone: normalizedPhone,
        role: 'CITIZEN',
      });
      setStep('done');
      showToast('Akun dan nomor WhatsApp berhasil diverifikasi', 'success');
    } catch {
      setError('Gagal memverifikasi kode OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileShell title="Daftar Akun Warga" backHref="/">
      {step === 'form' && (
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="rounded-xl border border-[#1E40AF]/20 bg-[#1E40AF]/5 p-3.5 text-sm text-[#1E3A8A]">
            Buat akun E-SURAT DESA dengan nomor WhatsApp aktif Anda untuk menerima kabar status surat.
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-name" className="block text-sm font-semibold text-[#111827]">
              Nama Lengkap
            </label>
            <input
              id="reg-name"
              type="text"
              placeholder="Contoh: Siti Aminah"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-phone" className="block text-sm font-semibold text-[#111827]">
              Nomor WhatsApp Aktif
            </label>
            <input
              id="reg-phone"
              type="tel"
              placeholder="Contoh: 081234567890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-village" className="block text-sm font-semibold text-[#111827]">
              Desa / Kelurahan (Provinsi Lampung)
            </label>
            <select
              id="reg-village"
              value={villageId}
              onChange={(e) => setVillageId(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base"
            >
              {VILLAGES.map((v) => (
                <option key={v.idDesa} value={v.idDesa}>
                  {v.nama} — Kec. {v.kecamatan}, {v.kabupaten}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="reg-pass" className="block text-sm font-semibold text-[#111827]">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                id="reg-pass"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-3.5 pr-12 text-base"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#6B7280]"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            {password.length > 0 && (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={
                      pwEval.level === 'WEAK'
                        ? 'text-[#DC2626]'
                        : pwEval.level === 'MEDIUM'
                          ? 'text-[#D97706]'
                          : 'text-[#15803D]'
                    }
                  >
                    {pwEval.label}
                  </span>
                  <span className="text-[#6B7280]">{pwEval.score}/5</span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full ${
                        idx <= pwEval.score
                          ? pwEval.level === 'WEAK'
                            ? 'bg-[#DC2626]'
                            : pwEval.level === 'MEDIUM'
                              ? 'bg-[#F59E0B]'
                              : 'bg-[#15803D]'
                          : 'bg-[#E5E7EB]'
                      }`}
                    />
                  ))}
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                  {[
                    { ok: pwEval.checks.minLength, text: 'Minimal 8 karakter' },
                    { ok: pwEval.checks.hasUpper, text: 'Huruf besar (A-Z)' },
                    { ok: pwEval.checks.hasLower, text: 'Huruf kecil (a-z)' },
                    { ok: pwEval.checks.hasNumber, text: 'Angka (0-9)' },
                    { ok: pwEval.checks.hasSpecial, text: 'Karakter khusus (!@#)' },
                  ].map((c) => (
                    <li
                      key={c.text}
                      className={`flex items-center gap-1.5 ${
                        c.ok ? 'text-[#15803D] font-medium' : 'text-[#6B7280]'
                      }`}
                    >
                      {c.ok ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                      <span>{c.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-pass2" className="block text-sm font-semibold text-[#111827]">
              Ulangi Kata Sandi
            </label>
            <input
              id="reg-pass2"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-base"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-5 w-5 accent-[#1E40AF]"
            />
            <span className="text-sm text-[#111827]">
              Saya menyetujui syarat penggunaan dan kebijakan privasi E-SURAT DESA.
            </span>
          </label>

          {error && <p className="text-sm font-medium text-[#DC2626]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E40AF] text-base font-semibold text-white hover:bg-[#1E3A8A]"
          >
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
            <span>Daftar & Kirim Kode WhatsApp</span>
          </button>
        </form>
      )}

      {step === 'otp' && (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div className="rounded-2xl bg-white p-5 elevation-2 space-y-3 text-center">
            <MessageCircle className="mx-auto h-10 w-10 text-[#075E54]" />
            <h2 className="text-lg font-bold text-[#111827]">Verifikasi Nomor WhatsApp</h2>
            <p className="text-sm text-[#6B7280]">
              Masukkan 6 digit kode OTP untuk nomor <strong>{normalizedPhone}</strong>.
            </p>
            {devOtpHint && (
              <div className="rounded-xl border border-[#1E40AF]/20 bg-[#1E40AF]/5 p-3 text-xs text-[#1E3A8A] space-y-2">
                <p>
                  <strong>Mode Demonstrasi:</strong> Gunakan kode OTP{' '}
                  <strong className="font-mono-code text-sm">{devOtpHint}</strong> untuk menyelesaikan verifikasi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOtpInput(devOtpHint);
                    showToast(`Kode OTP ${devOtpHint} disalin ke kolom`, 'info');
                  }}
                  className="rounded-lg border border-[#1E40AF]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#1E40AF]/10"
                >
                  Isi / Salin Kode {devOtpHint}
                </button>
              </div>
            )}
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="000000"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              className="font-mono-code min-h-[52px] w-full rounded-xl border border-[#E5E7EB] text-center text-2xl font-bold tracking-widest"
            />
            {error && <p className="text-sm font-medium text-[#DC2626]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="min-h-[48px] w-full rounded-xl bg-[#1E40AF] text-base font-semibold text-white"
            >
              Verifikasi Akun
            </button>
          </div>
        </form>
      )}

      {step === 'done' && (
        <div className="elevation-2 rounded-2xl bg-white p-6 text-center space-y-4">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#15803D]" />
          <h2 className="text-xl font-bold text-[#111827]">Pendaftaran Selesai!</h2>
          <p className="text-sm text-[#6B7280]">
            Akun Anda dan nomor WhatsApp <strong>{normalizedPhone}</strong> telah terverifikasi.
          </p>
          <Link
            href="/"
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1E40AF] text-base font-semibold text-white"
          >
            Kembali ke Beranda
          </Link>
        </div>
      )}
    </MobileShell>
  );
}
