import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { computeGovernmentAnalytics } from '@/server/analytics';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req, 'report.view');
  if ('errorResponse' in auth) return auth.errorResponse;

  const { searchParams } = req.nextUrl;
  const data = computeGovernmentAnalytics(auth.user, {
    districtId: searchParams.get('districtId') ?? undefined,
    villageId: searchParams.get('villageId') ?? undefined,
    serviceSlug: searchParams.get('serviceSlug') ?? undefined,
    status: searchParams.get('status') ?? undefined,
  });

  return NextResponse.json({ data });
}
