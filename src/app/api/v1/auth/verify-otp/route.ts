import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeIndonesianPhone,
  verifyWhatsAppOtp,
} from '@/server/whatsapp-registration';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const phone = String(body?.phone ?? '').trim();
    const otp = String(body?.otp ?? '').trim();

    const phoneNormalized = normalizeIndonesianPhone(phone);
    if (!phoneNormalized || !otp) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp dan kode OTP wajib diisi.' },
        { status: 400 }
      );
    }

    const res = verifyWhatsAppOtp(phoneNormalized, otp);
    if (!res.valid) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }

    return NextResponse.json({
      verified: true,
      message: 'Nomor WhatsApp berhasil diverifikasi.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
