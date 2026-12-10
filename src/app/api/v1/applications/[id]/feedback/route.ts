import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { getScopedApplicationById, createAuditLog } from '@/server/repository';
import { addApplicationFeedback } from '@/server/admin-workflow';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(req, 'application.request_revision');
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
    const reason = String(body?.reason ?? '').trim();
    const instruction = String(body?.instruction ?? '').trim();
    const target = String(body?.target ?? 'Dokumen Persyaratan').trim();
    const isInternal = Boolean(body?.isInternal ?? false);

    if (!reason || !instruction) {
      return NextResponse.json(
        { error: 'Alasan dan instruksi perbaikan wajib diisi.' },
        { status: 400 }
      );
    }

    const fb = addApplicationFeedback(
      app.id,
      target,
      reason,
      instruction,
      auth.user.id,
      isInternal
    );
    createAuditLog(auth.user.id, 'APPLICATION_FEEDBACK_CREATED', 'applications', app.id);
    return NextResponse.json({ data: fb }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
