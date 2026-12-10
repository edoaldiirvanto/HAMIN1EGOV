import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'lacakdesa-api',
    version: 'v1',
    database: process.env.DATABASE_URL ? 'configured' : 'synthetic-pilot-adapter',
    timestamp: new Date().toISOString(),
  });
}
