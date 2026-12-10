import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { getScopedApplicationById, createAuditLog } from '@/server/repository';
import { validateDocumentItem } from '@/server/admin-workflow';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string; docId: string }> }
) {
  const auth = requireAuth(req, 'application.verify');
  if ('errorResponse' in auth) return auth.errorResponse;

  const { id, docId } = await context.params;
  const app = getScopedApplicationById(auth.user, id);
  if (!app) {
    return NextResponse.json(
      { error: 'Pengajuan tidak ditemukan atau di luar wilayah tugas Anda.' },
      { status: 404 }
    );
  }

  try {
    const body = await req.json();
    const status = body?.status;
    if (!['PENDING_REVIEW', 'VALID', 'INVALID', 'REVISION_REQUIRED'].includes(status)) {
      return NextResponse.json({ error: 'Status validasi dokumen tidak valid.' }, { status: 400 });
    }

    const record = validateDocumentItem(
      app.id,
      docId,
      Number(body?.versionNo ?? 1),
      status,
      auth.user.id,
      body?.publicReason,
      body?.internalNote
    );
    createAuditLog(auth.user.id, `DOCUMENT_VALIDATE_${status}`, 'documents', docId);
    return NextResponse.json({ data: record });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
