import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { LacakDesaProvider, useLacakDesa } from '../store';
import { DEMO_ADMIN_CREDENTIALS } from '@/data/seed';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <LacakDesaProvider>{children}</LacakDesaProvider>
);

describe('LacakDesa Store Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('submits a new Surat Pindah to an unconnected village and creates WA notif + log', () => {
    const { result } = renderHook(() => useLacakDesa(), { wrapper });

    let createdNomor = '';
    act(() => {
      const created = result.current.submitApplication({
        jenisLayanan: 'surat_pindah',
        nik: '1802012345671234',
        namaPemohon: 'Siti Aminah',
        tempatLahir: 'Lampung Selatan',
        tanggalLahir: '1987-05-14',
        alamat: 'Desa Karang Pucung',
        noWhatsApp: '081234561234',
        desaTujuanId: 'D-1802-001', // Desa Sabah Balau (terhubungDukcapil: false)
        alasanPindah: 'Keluarga',
        tanggalRencanaPindah: '2025-02-20',
        dokumen: [
          {
            id: 'd1',
            jenis: 'ktp',
            label: 'KTP',
            filename: 'ktp.jpg',
            size: 500000,
            mimeType: 'image/jpeg',
            uploadedAt: new Date().toISOString(),
          },
        ],
      });
      createdNomor = created.nomorPengajuan;
    });

    expect(createdNomor).toMatch(/^LD-\d{8}-\d{4}$/);
    const found = result.current.applications.find((a) => a.nomorPengajuan === createdNomor);
    expect(found).toBeDefined();
    expect(found?.desaTujuanTerhubung).toBe(false);
    expect(result.current.notifications.some((n) => n.idPengajuan === createdNomor)).toBe(true);
    expect(result.current.logs.some((l) => l.nomorPengajuan === createdNomor)).toBe(true);
  });

  it('updates application status from admin and syncs to citizen tracking & logs', () => {
    const { result } = renderHook(() => useLacakDesa(), { wrapper });

    act(() => {
      result.current.updateApplicationStatus(
        'LD-20250115-0042',
        'selesai',
        'Surat selesai dicetak',
        true
      );
    });

    const updated = result.current.applications.find(
      (a) => a.nomorPengajuan === 'LD-20250115-0042'
    );
    expect(updated?.statusTerkini).toBe('selesai');
    expect(result.current.logs[0].aksi).toBe('Proses Manual');
  });

  it('authenticates admin with demo credentials and rejects invalid credentials', () => {
    const { result } = renderHook(() => useLacakDesa(), { wrapper });

    let badLogin = { ok: true, error: '' };
    act(() => {
      const res = result.current.loginAdmin('wrong', 'wrong');
      badLogin = { ok: res.ok, error: res.error ?? '' };
    });
    expect(badLogin.ok).toBe(false);

    let goodLogin = { ok: false };
    act(() => {
      goodLogin = result.current.loginAdmin(
        DEMO_ADMIN_CREDENTIALS.username,
        DEMO_ADMIN_CREDENTIALS.password
      );
    });
    expect(goodLogin.ok).toBe(true);
    expect(result.current.adminUser?.nama).toBe(DEMO_ADMIN_CREDENTIALS.user.nama);
  });
});
