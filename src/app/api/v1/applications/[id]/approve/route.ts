import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { getScopedApplicationById, createAuditLog } from '@/server/repository';
import { recordVillageHeadApproval } from '@/server/admin-workflow';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(req, 'application.approve');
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
    const decision = body?.decision;
    const note = String(body?.note ?? '').trim();

    if (!['SETUJUI', 'TOLAK', 'KEMBALIKAN'].includes(decision)) {
      return NextResponse.json({ error: 'Keputusan persetujuan tidak valid.' }, { status: 400 });
    }

    const res = recordVillageHeadApproval(
      app.id,
      auth.user.id,
      auth.user.role,
      decision,
      note || `Keputusan ${decision} oleh ${auth.user.fullName}`
    );

    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 409 });
    }

    if (decision === 'SETUJUI') {
      app.status = 'selesai';
    } else if (decision === 'KEMBALIKAN') {
      app.status = 'tertahan';
    }

    createAuditLog(auth.user.id, `APPROVAL_${decision}`, 'applications', app.id);
    return NextResponse.json({ data: res.record });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
