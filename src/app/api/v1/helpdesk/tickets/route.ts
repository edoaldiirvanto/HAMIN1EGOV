import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { HELPDESK_TICKETS, createHelpdeskTicket } from '@/server/pilot';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;

  const data =
    auth.user.role === 'CITIZEN'
      ? HELPDESK_TICKETS.filter((t) => t.reporterUserId === auth.user.id)
      : HELPDESK_TICKETS;

  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const description = String(body?.description ?? '').trim();
    const category = body?.category ?? 'KESULITAN_PENGGUNAAN';
    const priority = body?.priority ?? 'MEDIUM';

    if (!description) {
      return NextResponse.json({ error: 'Deskripsi kendala wajib diisi.' }, { status: 400 });
    }

    const ticket = createHelpdeskTicket(
      auth.user.id,
      category,
      description,
      priority,
      auth.user.villageId
    );
    return NextResponse.json({ data: ticket }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
