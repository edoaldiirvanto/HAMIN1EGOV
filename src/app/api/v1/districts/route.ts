import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { PILOT_DISTRICTS } from '@/server/repository';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;
  const regionId = req.nextUrl.searchParams.get('regionId');
  const data = regionId
    ? PILOT_DISTRICTS.filter((d) => d.regionId === regionId)
    : PILOT_DISTRICTS;
  return NextResponse.json({ data });
}
