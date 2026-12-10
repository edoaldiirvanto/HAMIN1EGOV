import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { PILOT_REGIONS } from '@/server/repository';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;
  return NextResponse.json({ data: PILOT_REGIONS });
}
