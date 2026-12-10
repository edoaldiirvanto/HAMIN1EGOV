import { NextRequest, NextResponse } from 'next/server';
import { SERVER_USERS, createAuditLog, toPublicUser } from '@/server/repository';
import {
  checkLoginRateLimit,
  signSessionToken,
  verifyPassword,
} from '@/server/security';
import { SESSION_COOKIE_NAME } from '@/server/auth-middleware';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username = String(body?.username ?? '').trim();
    const password = String(body?.password ?? '');

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username dan password wajib diisi.' },
        { status: 400 }
      );
    }

    const ip = req.headers.get('x-forwarded-for') ?? 'local';
    if (!checkLoginRateLimit(`${ip}:${username}`)) {
      return NextResponse.json(
        { error: 'Terlalu banyak percobaan login. Coba lagi dalam 1 menit.' },
        { status: 429 }
      );
    }

    const userRecord = SERVER_USERS.find((u) => u.username === username);
    if (!userRecord || !verifyPassword(password, userRecord.passwordHash)) {
      return NextResponse.json(
        { error: 'Kredensial tidak valid.' },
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
