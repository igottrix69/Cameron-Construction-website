import { NextResponse } from 'next/server';
import { validateSession } from '@/lib/admin/server-auth';

export async function GET() {
  return NextResponse.json({ authenticated: validateSession() });
}
