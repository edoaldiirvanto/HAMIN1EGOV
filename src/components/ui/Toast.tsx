'use client';

import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useLacakDesa } from '@/lib/store';

export function ToastContainer() {
  const { toasts, dismissToast } = useLacakDesa();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 flex-col gap-2 px-4 md:bottom-6"
    >
      {toasts.map((toast) => {
        const styles = {
          success: 'bg-[#15803D] text-white',
          warning: 'bg-[#EA580C] text-white',
          error: 'bg-[#DC2626] text-white',
          info: 'bg-[#111827] text-white',
        }[toast.type];

        const Icon = {
          success: CheckCircle2,
          warning: AlertTriangle,
          error: XCircle,
          info: Info,
        }[toast.type];

        return (
          <div
            key={toast.id}
            role="status"
            className={`animate-toast-up elevation-3 flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium ${styles}`}
          >
            <div className="flex items-center gap-2.5">
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup notifikasi"
              className="rounded-lg p-1 opacity-80 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
