import { NextRequest, NextResponse } from 'next/server';
import { SERVER_APPLICATIONS } from '@/server/repository';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const cleaned = decodeURIComponent(code).trim();

  // Match by trackingNumber or SURAT-<trackingNumber>
  const normalizedTracking = cleaned.replace(/^SURAT-/i, '');
  const app = SERVER_APPLICATIONS.find(
    (a) => a.trackingNumber.toLowerCase() === normalizedTracking.toLowerCase()
  );

  if (!app) {
    return NextResponse.json(
      { error: 'Dokumen tidak ditemukan dalam catatan sistem.' },
      { status: 404 }
    );
  }

  // Return ONLY minimum non-sensitive public metadata (NEVER full NIK, address, or personal docs)
  return NextResponse.json({
    data: {
      documentNumber: `SURAT-${app.trackingNumber}`,
      serviceName: app.serviceName,
      issuingInstance: 'Pemerintah Desa (Pilot Provinsi Lampung)',
      issuedAt: app.submittedAt,
      status: app.status === 'selesai' ? 'VALID_SYSTEM_RECORD' : 'IN_PROCESS',
      revoked: false,
      certifiedElectronicSignature: false,
    },
  });
}
