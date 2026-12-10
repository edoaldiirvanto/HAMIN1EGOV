import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import {
  SERVER_STATUS_HISTORY,
  getScopedApplicationById,
} from '@/server/repository';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(req, 'application.view');
  if ('errorResponse' in auth) return auth.errorResponse;

  const { id } = await context.params;
  const app = getScopedApplicationById(auth.user, id);
  if (!app) {
    return NextResponse.json(
      { error: 'Pengajuan tidak ditemukan atau di luar wilayah tugas Anda.' },
      { status: 404 }
    );
  }

  const history = SERVER_STATUS_HISTORY.filter((h) => h.applicationId === app.id);
  return NextResponse.json({ data: history });
}
