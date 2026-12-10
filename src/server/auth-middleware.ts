import { NextRequest, NextResponse } from 'next/server';
import { AuthContextUser, PermissionCode, hasPermission } from './rbac';
import { verifySessionToken } from './security';

export const SESSION_COOKIE_NAME = 'lacakdesa_session';

export function getSessionUser(req: NextRequest): AuthContextUser | null {
  const cookieToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (cookieToken) {
    return verifySessionToken(cookieToken);
  }
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return verifySessionToken(authHeader.slice(7));
  }
  return null;
}

export function requireAuth(
  req: NextRequest,
  permission?: PermissionCode
): { user: AuthContextUser } | { errorResponse: NextResponse } {
  const user = getSessionUser(req);
  if (!user) {
    return {
      errorResponse: NextResponse.json(
        { error: 'Unauthorized: Sesi tidak valid atau telah berakhir.' },
        { status: 401 }
      ),
    };
  }
  if (permission && !hasPermission(user.role, permission)) {
    return {
      errorResponse: NextResponse.json(
        { error: `Forbidden: Role ${user.role} tidak memiliki izin ${permission}.` },
        { status: 403 }
      ),
    };
  }
  return { user };
}
