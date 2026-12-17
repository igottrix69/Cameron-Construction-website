import { NextResponse } from 'next/server';
import { destroySession } from '@/lib/admin/server-auth';

export async function POST() {
  destroySession();
  return NextResponse.json({ success: true });
}
