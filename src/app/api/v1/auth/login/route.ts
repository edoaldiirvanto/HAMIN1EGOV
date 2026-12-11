import { NextRequest, NextResponse } from 'next/server';
import { SERVER_USERS, createAuditLog, toPublicUser } from '@/server/repository';
import {
  checkLoginRateLimit,
  signSessionToken,
  verifyPassword,
} from '@/server/security';
import { SESSION_COOKIE_NAME } from '@/server/auth-middleware';
import { authenticateRegisteredCitizen } from '@/server/whatsapp-registration';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const identifier = String(body?.identifier ?? body?.username ?? body?.phone ?? '').trim();
    const password = String(body?.password ?? '');

    if (!identifier || !password) {
      return NextResponse.json(
        { error: 'Nama/nomor WhatsApp dan password wajib diisi.' },
        { status: 400 }
      );
    }

    const ip = req.headers.get('x-forwarded-for') ?? 'local';
    if (!checkLoginRateLimit(`${ip}:${identifier}`)) {
      return NextResponse.json(
        { error: 'Terlalu banyak percobaan login. Coba lagi dalam 1 menit.' },
        { status: 429 }
      );
    }

    // 1. Check registered citizen accounts (by WhatsApp or Full Name)
    const citizenAuth = authenticateRegisteredCitizen(identifier, password);
    if (citizenAuth.ok && citizenAuth.account) {
      const publicUser = {
        id: citizenAuth.account.id,
        username: citizenAuth.account.phoneNormalized,
        fullName: citizenAuth.account.fullName,
        role: 'CITIZEN' as const,
        villageId: citizenAuth.account.villageId,
        citizenId: citizenAuth.account.id,
      };
      const token = signSessionToken(publicUser);
      createAuditLog(publicUser.id, 'AUTH_LOGIN_CITIZEN', 'users', publicUser.id);
      const res = NextResponse.json({ user: publicUser });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 8 * 60 * 60,
      });
      return res;
    }

    // 2. Check officer/admin accounts
    const userRecord = SERVER_USERS.find((u) => u.username === identifier);
    if (!userRecord || !verifyPassword(password, userRecord.passwordHash)) {
      return NextResponse.json(
        { error: citizenAuth.error ?? 'Kredensial tidak valid.' },
        { status: 401 }
      );
    }

    const publicUser = toPublicUser(userRecord);
    const token = signSessionToken(publicUser);
    createAuditLog(publicUser.id, 'AUTH_LOGIN', 'users', publicUser.id);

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
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
