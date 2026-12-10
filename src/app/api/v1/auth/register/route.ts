import { NextRequest, NextResponse } from 'next/server';
import {
  issueWhatsAppOtp,
  registerCitizenAccount,
} from '@/server/whatsapp-registration';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body?.fullName ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const password = String(body?.password ?? '');
    const villageId = String(body?.villageId ?? '').trim();
    const whatsappOptIn = Boolean(body?.whatsappOptIn ?? true);

    if (!fullName || !phone || !password || !villageId) {
      return NextResponse.json(
        { error: 'Nama lengkap, nomor WhatsApp, kata sandi, dan desa wajib diisi.' },
        { status: 400 }
      );
    }

    const reg = registerCitizenAccount({
      fullName,
      phone,
      password,
      villageId,
      whatsappOptIn,
    });

    if (!reg.ok || !reg.account) {
      return NextResponse.json({ error: reg.error }, { status: 400 });
    }

    const otpRes = issueWhatsAppOtp(reg.account.phoneNormalized);
    if (!otpRes.ok) {
      return NextResponse.json({ error: otpRes.error }, { status: 429 });
    }

    return NextResponse.json(
      {
        message: 'Pendaftaran berhasil. Silakan verifikasi nomor WhatsApp Anda.',
        phoneNormalized: reg.account.phoneNormalized,
        providerStatus: otpRes.providerStatus,
        devOtp: otpRes.devOtp,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
