'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';

const OFFICERS = [
  { id: '1', name: 'Andi Pratama', role: 'VILLAGE_OPERATOR', scope: 'Desa Karang Pucung', status: 'Aktif' },
  { id: '2', name: 'Sekretaris Desa', role: 'VILLAGE_SECRETARY', scope: 'Desa Karang Pucung', status: 'Aktif' },
  { id: '3', name: 'Kepala Desa', role: 'VILLAGE_HEAD', scope: 'Desa Karang Pucung', status: 'Aktif' },
  { id: '4', name: 'Admin Kecamatan', role: 'DISTRICT_ADMIN', scope: 'Kecamatan Way Sulan', status: 'Aktif' },
  { id: '5', name: 'Admin Pemda', role: 'PEMDA_ADMIN', scope: 'Provinsi Lampung', status: 'Aktif' },
];

export default function AdminPetugasPage() {
  return (
    <AdminShell title="Manajemen Petugas & Kewenangan">
      <div className="elevation-1 overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase text-[#6B7280]">
              <tr>
                <th className="px-4 py-3.5">Petugas</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Wilayah Tugas</th>
                <th className="px-4 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {OFFICERS.map((o) => (
                <tr key={o.id} className="hover:bg-[#F9FAFB]">
                  <td className="px-4 py-3.5 font-semibold text-[#111827] flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#1E40AF]" />
                    <span>{o.name}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono-code text-xs text-[#1E40AF]">{o.role}</td>
                  <td className="px-4 py-3.5 text-[#374151]">{o.scope}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-[#15803D]/10 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
