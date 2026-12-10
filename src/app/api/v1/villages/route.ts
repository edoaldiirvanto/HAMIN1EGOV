import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { PILOT_VILLAGES } from '@/server/repository';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;
  const districtId = req.nextUrl.searchParams.get('districtId');
  const data = districtId
    ? PILOT_VILLAGES.filter((v) => v.districtId === districtId)
    : PILOT_VILLAGES;
  return NextResponse.json({ data });
}
