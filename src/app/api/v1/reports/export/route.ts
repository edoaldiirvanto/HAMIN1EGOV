import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { listScopedApplications, createAuditLog } from '@/server/repository';
import { computeSlaIndicator } from '@/server/analytics';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req, 'report.view');
  if ('errorResponse' in auth) return auth.errorResponse;

  const format = req.nextUrl.searchParams.get('format') ?? 'csv';
  const scoped = listScopedApplications(auth.user);

  createAuditLog(
    auth.user.id,
    `REPORT_EXPORT_${format.toUpperCase()}`,
    'reports',
    auth.user.regionId ?? auth.user.districtId ?? auth.user.villageId ?? 'global'
  );

  if (format === 'json') {
    return NextResponse.json({
      exportedAt: new Date().toISOString(),
      scopeRole: auth.user.role,
      total: scoped.length,
      data: scoped.map((a) => ({
        trackingNumber: a.trackingNumber,
        serviceName: a.serviceName,
        citizenName: a.citizenName,
        nikMasked: a.nikMasked, // Never expose plaintext NIK
        status: a.status,
        sla: computeSlaIndicator(a.submittedAt, a.status, a.serviceSlug),
        submittedAt: a.submittedAt,
      })),
    });
  }

  const header = 'Nomor Pengajuan,Jenis Layanan,Pemohon,NIK (Masked),Status,SLA,Tanggal Pengajuan';
  const rows = scoped.map((a) =>
    [
      a.trackingNumber,
      `"${a.serviceName}"`,
      `"${a.citizenName}"`,
      a.nikMasked,
      a.status,
      computeSlaIndicator(a.submittedAt, a.status, a.serviceSlug),
      a.submittedAt,
    ].join(',')
  );
  const csvContent = [header, ...rows].join('\n');

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="laporan-esurat-desa.csv"',
    },
  });
}
