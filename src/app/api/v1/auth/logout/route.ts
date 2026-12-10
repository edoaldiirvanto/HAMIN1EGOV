import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, getSessionUser } from '@/server/auth-middleware';
import { createAuditLog } from '@/server/repository';

export async function POST(req: NextRequest) {
  const user = getSessionUser(req);
  if (user) {
    createAuditLog(user.id, 'AUTH_LOGOUT', 'users', user.id);
  }
  const res = NextResponse.json({ message: 'Logout berhasil.' });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
