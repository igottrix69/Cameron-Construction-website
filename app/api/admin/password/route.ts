import { NextResponse } from 'next/server';
import { verifyPassword, validateSession, updatePasswordHash } from '@/lib/admin/server-auth';

export async function POST(request: Request) {
  try {
    if (!validateSession()) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    const { currentPassword, newPassword } = await request.json();
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'Both passwords are required' }, { status: 400 });
    }
    if (newPassword.length < 8) {
      return NextResponse.json({ error: 'New password must be at least 8 characters' }, { status: 400 });
    }
    if (!verifyPassword(currentPassword)) {
      return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
    }
    updatePasswordHash(newPassword);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
