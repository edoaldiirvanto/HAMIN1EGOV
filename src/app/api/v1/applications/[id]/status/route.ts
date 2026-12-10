import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import {
  SERVER_STATUS_HISTORY,
  createAuditLog,
  getScopedApplicationById,
} from '@/server/repository';

const VALID_STATUSES = [
  'baru',
  'diproses_desa',
  'diproses_kecamatan',
  'tertahan',
  'selesai',
] as const;

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(req, 'application.update_status');
  if ('errorResponse' in auth) return auth.errorResponse;

  const { id } = await context.params;
  const app = getScopedApplicationById(auth.user, id);
  if (!app) {
    return NextResponse.json(
      { error: 'Pengajuan tidak ditemukan atau di luar wilayah tugas Anda.' },
      { status: 404 }
    );
  }

  try {
    const body = await req.json();
    const nextStatus = body?.status;
    const note = String(body?.note ?? 'Status diperbarui oleh petugas.').trim();

    if (!VALID_STATUSES.includes(nextStatus)) {
      return NextResponse.json(
        { error: 'Status pengajuan tidak valid.' },
        { status: 400 }
      );
    }

    const fromStatus = app.status;
    app.status = nextStatus;

    SERVER_STATUS_HISTORY.unshift({
      id: `hist-${Date.now()}`,
      applicationId: app.id,
      actorUserId: auth.user.id,
      fromStatus,
      toStatus: nextStatus,
      note,
      createdAt: new Date().toISOString(),
    });
    createAuditLog(auth.user.id, 'APPLICATION_STATUS_UPDATE', 'applications', app.id);

    return NextResponse.json({ data: app });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
