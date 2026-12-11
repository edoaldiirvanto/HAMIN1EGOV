'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  ActivityLog,
  AdminUser,
  Application,
  ApplicationDocument,
  ApplicationStatus,
  CitizenProfile,
  NotificationWA,
  ServiceSlug,
} from '@/types/lacakdesa';
import {
  DEFAULT_CITIZEN_PROFILE,
  DEMO_ADMIN_CREDENTIALS,
  SEED_APPLICATIONS,
  SEED_LOGS,
  SEED_NOTIFICATIONS,
  SERVICES,
  VILLAGES,
} from '@/data/seed';
import { generateTrackingNumber, maskNIK, maskPhone } from './validation';

const STORAGE_KEYS = {
  APPS: 'lacakdesa_applications_v2',
  NOTIFS: 'lacakdesa_notifications_v2',
  LOGS: 'lacakdesa_logs_v2',
  ADMIN: 'lacakdesa_admin_v2',
  CITIZEN_USER: 'esurat_citizen_user_v1',
  LARGE_TEXT: 'lacakdesa_large_text_v2',
};

export interface CitizenSessionUser {
  id: string;
  fullName: string;
  phone: string;
  role: 'CITIZEN';
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
}

export interface SubmitApplicationInput {
  jenisLayanan: ServiceSlug;
  nik: string;
  namaPemohon: string;
  tempatLahir: string;
  tanggalLahir: string;
  alamat: string;
  noWhatsApp: string;
  desaTujuanId?: string;
  alasanPindah?: string;
  tanggalRencanaPindah?: string;
  keteranganTambahan?: string;
  detailTambahan?: Record<string, string>;
  dokumen: ApplicationDocument[];
}

interface LacakDesaContextValue {
  applications: Application[];
  notifications: NotificationWA[];
  logs: ActivityLog[];
  profile: CitizenProfile;
  currentUser: CitizenSessionUser | null;
  adminUser: AdminUser | null;
  largeText: boolean;
  toasts: ToastItem[];
  isHydrated: boolean;
  loginCitizen: (user: CitizenSessionUser) => void;
  logoutCitizen: () => void;
  toggleLargeText: () => void;
  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  submitApplication: (input: SubmitApplicationInput) => Application;
  updateApplicationStatus: (
    nomorPengajuan: string,
    nextStatus: ApplicationStatus,
    catatan: string,
    isManualProcess?: boolean
  ) => void;
  uploadAdditionalDocument: (nomorPengajuan: string, doc: ApplicationDocument) => void;
  loginAdmin: (username: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;
  resetDemoData: () => void;
}

const LacakDesaContext = createContext<LacakDesaContextValue | null>(null);

export function LacakDesaProvider({ children }: { children: React.ReactNode }) {
  const [applications, setApplications] = useState<Application[]>(() => {
    if (typeof window === 'undefined') return SEED_APPLICATIONS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.APPS);
      return saved ? JSON.parse(saved) : SEED_APPLICATIONS;
    } catch {
      return SEED_APPLICATIONS;
    }
  });
  const [notifications, setNotifications] = useState<NotificationWA[]>(() => {
    if (typeof window === 'undefined') return SEED_NOTIFICATIONS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFS);
      return saved ? JSON.parse(saved) : SEED_NOTIFICATIONS;
    } catch {
      return SEED_NOTIFICATIONS;
    }
  });
  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    if (typeof window === 'undefined') return SEED_LOGS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
      return saved ? JSON.parse(saved) : SEED_LOGS;
    } catch {
      return SEED_LOGS;
    }
  });
  const [currentUser, setCurrentUser] = useState<CitizenSessionUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CITIZEN_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [largeText, setLargeText] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(STORAGE_KEYS.LARGE_TEXT) === 'true';
    } catch {
      return false;
    }
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const isHydrated = true;

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(applications));
    } catch {
      // Ignore quota errors
    }
  }, [applications, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
    } catch {}
  }, [notifications, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
    } catch {}
  }, [logs, isHydrated]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = largeText ? '18px' : '16px';
    }
  }, [largeText]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastItem['type'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3500);
    },
    [dismissToast]
  );

  const toggleLargeText = useCallback(() => {
    setLargeText((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEYS.LARGE_TEXT, String(next));
      } catch {}
      return next;
    });
  }, []);

  const submitApplication = useCallback(
    (input: SubmitApplicationInput): Application => {
      const service = SERVICES.find((s) => s.slug === input.jenisLayanan) ?? SERVICES[0];
      const village = input.desaTujuanId
        ? VILLAGES.find((v) => v.idDesa === input.desaTujuanId)
        : undefined;

      const now = new Date();
      const nomorPengajuan = generateTrackingNumber(now, 43 + applications.length);
      const estimasiDate = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
      const estimasiSelesai = estimasiDate.toISOString().split('T')[0];

      const desaTujuanTerhubung = village ? village.terhubungDukcapil : true;

      const newApp: Application = {
        ownerUserId: currentUser?.id,
        nomorPengajuan,
        jenisLayanan: input.jenisLayanan,
        jenisSurat: service.nama,
        nik: input.nik,
        nikMasked: maskNIK(input.nik),
        namaPemohon: input.namaPemohon,
        tempatLahir: input.tempatLahir,
        tanggalLahir: input.tanggalLahir,
        alamat: input.alamat,
        noWhatsApp: input.noWhatsApp,
        noWhatsAppMasked: maskPhone(input.noWhatsApp),
        desaAsal: DEFAULT_CITIZEN_PROFILE.desaAsal,
        desaTujuanId: village?.idDesa,
        desaTujuan: village?.nama,
        desaTujuanTerhubung,
        alasanPindah: input.alasanPindah,
        tanggalRencanaPindah: input.tanggalRencanaPindah,
        keteranganTambahan: input.keteranganTambahan,
        detailTambahan: input.detailTambahan,
        tanggalPengajuan: now.toISOString(),
        statusTerkini: 'baru',
        estimasiSelesai,
        tahapan: [
          {
            id: 1,
            nama: 'Diajukan di Desa Asal',
            status: 'selesai',
            timestamp: now.toISOString(),
            catatan: `Pengajuan dan ${input.dokumen.length} berkas diterima sistem.`,
          },
          {
            id: 2,
            nama: 'Diverifikasi Desa Asal',
            status: 'berjalan',
            estimasi: '1 hari kerja',
            catatan: 'Menunggu verifikasi operator Desa Karang Pucung.',
          },
          {
            id: 3,
            nama: 'Diproses Kecamatan (SKPWNI)',
            status: 'belum',
            estimasi: '1 hari kerja',
          },
          {
            id: 4,
            nama: 'Diterima Desa Tujuan',
            status: 'belum',
            catatan: desaTujuanTerhubung
              ? undefined
              : `${village?.nama} belum terhubung Dukcapil; akan dilanjutkan manual.`,
          },
          {
            id: 5,
            nama: 'Selesai',
            status: 'belum',
            estimasi: estimasiSelesai,
          },
        ],
        dokumen: input.dokumen,
      };

      setApplications((prev) => [newApp, ...prev]);

      const newNotif: NotificationWA = {
        id: `N-${Date.now()}`,
        idPengajuan: nomorPengajuan,
        nomorTujuan: maskPhone(input.noWhatsApp),
        pesan: `Halo ${input.namaPemohon}, pengajuan ${service.namaSingkat} (${nomorPengajuan}) telah kami terima.${
          !desaTujuanTerhubung && village
            ? ` Catatan: ${village.nama} belum terhubung Dukcapil, proses akan dilanjutkan manual oleh petugas.`
            : ''
        }`,
        terkirimPada: now.toISOString(),
        dibaca: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);

      const newLog: ActivityLog = {
        id: `LOG-${Date.now()}`,
        nomorPengajuan,
        namaPemohon: input.namaPemohon,
        petugas: 'Sistem (Mandiri Warga)',
        aksi: 'Pengajuan Baru',
        catatan: `Pengajuan ${service.namaSingkat} dikirim warga.`,
        waktu: now.toISOString(),
      };
      setLogs((prev) => [newLog, ...prev]);

      return newApp;
    },
    [applications.length, currentUser?.id]
  );

  const updateApplicationStatus = useCallback(
    (
      nomorPengajuan: string,
      nextStatus: ApplicationStatus,
      catatan: string,
      isManualProcess = false
    ) => {
      const now = new Date().toISOString();
      const petugasName = adminUser?.nama ?? 'Andi Pratama';

      setApplications((prev) =>
        prev.map((app) => {
          if (app.nomorPengajuan !== nomorPengajuan) return app;

          const updatedTahapan = app.tahapan.map((step) => {
            if (nextStatus === 'diproses_desa') {
              if (step.id === 2) return { ...step, status: 'berjalan' as const, petugas: petugasName, catatan };
            }
            if (nextStatus === 'diproses_kecamatan') {
              if (step.id <= 2) return { ...step, status: 'selesai' as const, timestamp: step.timestamp ?? now, petugas: step.petugas ?? petugasName };
              if (step.id === 3) return { ...step, status: 'berjalan' as const, catatan };
            }
            if (nextStatus === 'tertahan') {
              if (step.id === 4) return { ...step, status: 'tertahan' as const, catatan };
            }
            if (nextStatus === 'selesai') {
              return { ...step, status: 'selesai' as const, timestamp: step.timestamp ?? now, petugas: step.petugas ?? petugasName };
            }
            return step;
          });

          return {
            ...app,
            statusTerkini: nextStatus,
            alasanTertahan: nextStatus === 'tertahan' ? 'desa_belum_terhubung' : null,
            catatanTertahan: nextStatus === 'tertahan' ? catatan : undefined,
            tahapan: updatedTahapan,
          };
        })
      );

      const targetApp = applications.find((a) => a.nomorPengajuan === nomorPengajuan);
      const statusLabelMap: Record<ApplicationStatus, string> = {
        baru: 'Baru',
        diproses_desa: 'Diverifikasi Desa',
        diproses_kecamatan: 'Diproses Kecamatan',
        tertahan: 'Tertahan',
        selesai: 'Selesai',
      };

      const newNotif: NotificationWA = {
        id: `N-${Date.now()}`,
        idPengajuan: nomorPengajuan,
        nomorTujuan: targetApp?.noWhatsAppMasked ?? '0812••••1234',
        pesan: `Update E-SURAT DESA (${nomorPengajuan}): Status pengajuan Anda kini "${statusLabelMap[nextStatus]}". ${catatan}`,
        terkirimPada: now,
        dibaca: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);

      const aksiLabel: ActivityLog['aksi'] = isManualProcess
        ? 'Proses Manual'
        : nextStatus === 'selesai'
          ? 'Selesai'
          : nextStatus === 'tertahan'
            ? 'Tandai Tertahan'
            : 'Teruskan ke Kecamatan';

      const newLog: ActivityLog = {
        id: `LOG-${Date.now()}`,
        nomorPengajuan,
        namaPemohon: targetApp?.namaPemohon ?? 'Warga',
        petugas: petugasName,
        aksi: aksiLabel,
        catatan,
        waktu: now,
      };
      setLogs((prev) => [newLog, ...prev]);
    },
    [adminUser, applications]
  );

  const uploadAdditionalDocument = useCallback(
    (nomorPengajuan: string, doc: ApplicationDocument) => {
      const now = new Date().toISOString();
      setApplications((prev) =>
        prev.map((app) => {
          if (app.nomorPengajuan !== nomorPengajuan) return app;
          return {
            ...app,
            statusTerkini: 'diproses_desa',
            alasanTertahan: null,
            catatanTertahan: undefined,
            dokumen: [...app.dokumen, doc],
            tahapan: app.tahapan.map((step) =>
              step.status === 'tertahan'
                ? { ...step, status: 'berjalan', catatan: 'Berkas tambahan telah diunggah warga.' }
                : step
            ),
          };
        })
      );

      const targetApp = applications.find((a) => a.nomorPengajuan === nomorPengajuan);
      setLogs((prev) => [
        {
          id: `LOG-${Date.now()}`,
          nomorPengajuan,
          namaPemohon: targetApp?.namaPemohon ?? 'Warga',
          petugas: 'Sistem (Mandiri Warga)',
          aksi: 'Unggah Berkas Tambahan',
          catatan: `Warga mengunggah berkas tambahan: ${doc.filename}`,
          waktu: now,
        },
        ...prev,
      ]);
    },
    [applications]
  );

  const loginCitizen = useCallback((user: CitizenSessionUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(STORAGE_KEYS.CITIZEN_USER, JSON.stringify(user));
    } catch {}
  }, []);

  const logoutCitizen = useCallback(() => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.CITIZEN_USER);
    } catch {}
  }, []);

  const loginAdmin = useCallback((username: string, password: string) => {
    if (
      username.trim() === DEMO_ADMIN_CREDENTIALS.username &&
      password === DEMO_ADMIN_CREDENTIALS.password
    ) {
      setAdminUser(DEMO_ADMIN_CREDENTIALS.user);
      try {
        localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(DEMO_ADMIN_CREDENTIALS.user));
      } catch {}
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Nama pengguna atau kata sandi tidak sesuai. Gunakan akun demo yang tersedia.',
    };
  }, []);

  const logoutAdmin = useCallback(() => {
    setAdminUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.ADMIN);
    } catch {}
  }, []);

  const resetDemoData = useCallback(() => {
    setApplications(SEED_APPLICATIONS);
    setNotifications(SEED_NOTIFICATIONS);
    setLogs(SEED_LOGS);
    try {
      localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(SEED_APPLICATIONS));
      localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(SEED_NOTIFICATIONS));
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(SEED_LOGS));
    } catch {}
    showToast('Data demo berhasil direset ke kondisi awal', 'info');
  }, [showToast]);

  return (
    <LacakDesaContext.Provider
      value={{
        applications,
        notifications,
        logs,
        profile: DEFAULT_CITIZEN_PROFILE,
        currentUser,
        adminUser,
        largeText,
        toasts,
        isHydrated,
        loginCitizen,
        logoutCitizen,
        toggleLargeText,
        showToast,
        dismissToast,
        submitApplication,
        updateApplicationStatus,
        uploadAdditionalDocument,
        loginAdmin,
        logoutAdmin,
        resetDemoData,
      }}
    >
      {children}
    </LacakDesaContext.Provider>
  );
}

export function useLacakDesa() {
  const ctx = useContext(LacakDesaContext);
  if (!ctx) {
    throw new Error('useLacakDesa must be used within LacakDesaProvider');
  }
  return ctx;
}
