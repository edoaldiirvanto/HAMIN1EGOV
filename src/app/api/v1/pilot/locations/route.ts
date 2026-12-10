import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth-middleware';
import { PILOT_LOCATIONS, PilotLocation } from '@/server/pilot';

export async function GET(req: NextRequest) {
  const auth = requireAuth(req, 'report.view');
  if ('errorResponse' in auth) return auth.errorResponse;
  return NextResponse.json({ data: PILOT_LOCATIONS });
}

export async function POST(req: NextRequest) {
  const auth = requireAuth(req, 'user.manage');
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const newLoc: PilotLocation = {
      id: `pilot-${Date.now()}`,
      provinceName: 'Provinsi Lampung',
      regencyName: String(body?.regencyName ?? '').trim(),
      districtName: String(body?.districtName ?? '').trim(),
      villageName: String(body?.villageName ?? '').trim(),
      status: 'PROPOSED',
      picName: String(body?.picName ?? '').trim(),
      plannedStartDate: body?.plannedStartDate,
      trainingCompleted: false,
      deviceReady: Boolean(body?.deviceReady),
      internetReady: Boolean(body?.internetReady),
      isSyntheticTest: Boolean(body?.isSyntheticTest ?? false),
    };

    if (!newLoc.regencyName || !newLoc.districtName || !newLoc.villageName || !newLoc.picName) {
      return NextResponse.json(
        { error: 'Nama kabupaten/kota, kecamatan, desa, dan PIC wajib diisi.' },
        { status: 400 }
      );
    }

    PILOT_LOCATIONS.unshift(newLoc);
    return NextResponse.json({ data: newLoc }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
}
