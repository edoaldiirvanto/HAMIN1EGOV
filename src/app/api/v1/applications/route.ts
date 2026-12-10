import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import {
  PILOT_VILLAGES,
  SERVER_APPLICATIONS,
  SERVER_STATUS_HISTORY,
  createAuditLog,
  listScopedApplications,
} from '@/server/repository';
import { generateTrackingNumber } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req, 'application.view');
  if ('errorResponse' in auth) return auth.errorResponse;

  const data = listScopedApplications(auth.user);
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  const auth = requireAuth(req, 'application.create');
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const serviceSlug = String(body?.serviceSlug ?? '').trim();
    const serviceName = String(body?.serviceName ?? serviceSlug).trim();
    const originVillageId = String(
      body?.originVillageId ?? auth.user.villageId ?? 'vil-pilot-a'
    );

    if (!serviceSlug) {
      return NextResponse.json(
        { error: 'serviceSlug wajib diisi.' },
        { status: 400 }
      );
    }

    const village = PILOT_VILLAGES.find((v) => v.id === originVillageId);
    if (!village) {
      return NextResponse.json(
        { error: 'Desa asal tidak ditemukan.' },
        { status: 400 }
      );
    }

    const id = `app-${Date.now()}`;
    const trackingNumber = generateTrackingNumber(
      new Date(),
      44 + SERVER_APPLICATIONS.length
    );

    const newApp = {
      id,
      trackingNumber,
      citizenId: auth.user.citizenId ?? auth.user.id,
      citizenName: auth.user.fullName,
      nikMasked: '9901••••••••0001',
      serviceSlug,
      serviceName,
      regionId: auth.user.regionId ?? 'reg-pilot-01',
      districtId: village.districtId,
      originVillageId: village.id,
      destinationVillageId: body?.destinationVillageId,
      status: 'baru' as const,
      submittedAt: new Date().toISOString(),
    };

    SERVER_APPLICATIONS.unshift(newApp);
    SERVER_STATUS_HISTORY.unshift({
      id: `hist-${Date.now()}`,
      applicationId: id,
      actorUserId: auth.user.id,
      fromStatus: null,
      toStatus: 'baru',
      note: 'Pengajuan baru dibuat melalui API.',
      createdAt: new Date().toISOString(),
    });
    createAuditLog(auth.user.id, 'APPLICATION_CREATE', 'applications', id);

    return NextResponse.json({ data: newApp }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
