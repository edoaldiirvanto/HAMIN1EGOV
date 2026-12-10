import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { listScopedApplications } from '@/server/repository';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req, 'application.view');
  if ('errorResponse' in auth) return auth.errorResponse;

  const scoped = listScopedApplications(auth.user);
  const summary = {
    total: scoped.length,
    diproses: scoped.filter(
      (a) =>
        a.status === 'baru' ||
        a.status === 'diproses_desa' ||
        a.status === 'diproses_kecamatan'
    ).length,
    tertahan: scoped.filter((a) => a.status === 'tertahan').length,
    selesai: scoped.filter((a) => a.status === 'selesai').length,
  };

  return NextResponse.json({ data: summary });
}
