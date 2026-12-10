import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req);
  if ('errorResponse' in auth) return auth.errorResponse;
  return NextResponse.json({ user: auth.user });
}
