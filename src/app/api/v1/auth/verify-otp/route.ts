import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeIndonesianPhone,
  verifySignedOtpChallenge,
  verifyWhatsAppOtp,
} from '@/server/whatsapp-registration';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const phone = String(body?.phone ?? '').trim();
    const otp = String(body?.otp ?? '').trim();
    const challengeToken =
      String(body?.challengeToken ?? '').trim() ||
      req.cookies.get('esurat_otp_challenge')?.value ||
      '';

    const phoneNormalized = normalizeIndonesianPhone(phone);
    if (!phoneNormalized || !otp) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp dan kode OTP wajib diisi.' },
        { status: 400 }
      );
    }

    const res = challengeToken
      ? verifySignedOtpChallenge(challengeToken, phoneNormalized, otp)
      : verifyWhatsAppOtp(phoneNormalized, otp);

    if (!res.valid) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }

    const response = NextResponse.json({
      verified: true,
      message: 'Nomor WhatsApp berhasil diverifikasi.',
    });
    response.cookies.delete('esurat_otp_challenge');
    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
