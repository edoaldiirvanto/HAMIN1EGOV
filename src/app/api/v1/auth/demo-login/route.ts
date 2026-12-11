import { NextRequest, NextResponse } from 'next/server';
import { SERVER_USERS, createAuditLog, toPublicUser } from '@/server/repository';
import { signSessionToken } from '@/server/security';
import { SESSION_COOKIE_NAME } from '@/server/auth-middleware';

export async function POST(req: NextRequest) {
  // Demo mode is enabled for presentation/pilot unless explicitly disabled via DEMO_MODE=false
  const demoEnabled = process.env.DEMO_MODE !== 'false';

  if (!demoEnabled) {
    return NextResponse.json(
      { error: 'Mode demo dinonaktifkan.' },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const accountType = body?.accountType;

    const targetUsername =
      accountType === 'ADMIN_DESA'
        ? 'operator.desa.a'
        : accountType === 'DISTRICT_ADMIN'
          ? 'camat.satu'
          : accountType === 'DESTINATION_VILLAGE_OPERATOR'
            ? 'operator.tujuan.b'
            : accountType === 'CITIZEN'
              ? 'warga.pilot.1'
              : null;

    if (!targetUsername) {
      return NextResponse.json(
        { error: 'Pilihan akun demo tidak valid.' },
        { status: 400 }
      );
    }

    const userRecord = SERVER_USERS.find((u) => u.username === targetUsername);
    if (!userRecord) {
      return NextResponse.json(
        { error: 'Akun demo belum tersedia.' },
        { status: 404 }
      );
    }

    const publicUser = toPublicUser(userRecord);
    const token = signSessionToken(publicUser);
    createAuditLog(publicUser.id, 'DEMO_AUTH_LOGIN', 'users', publicUser.id);

    const res = NextResponse.json({ user: publicUser });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 8 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
