import { createHmac, createHash, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE = 'ccs_admin_session';
const PW_OVERRIDE_COOKIE = 'ccs_pw_override';
const SESSION_DURATION = 8 * 60 * 60; // 8 hours in seconds

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'fallback-secret-change-me';
}

function getPasswordHash(): string {
  const jar = cookies();
  const override = jar.get(PW_OVERRIDE_COOKIE)?.value;
  if (override) return override;
  return process.env.ADMIN_PASSWORD_HASH || '';
}

function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

function signToken(payload: Record<string, unknown>): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = createHmac('sha256', getSecret()).update(data).digest('base64url');
  return `${data}.${signature}`;
}

function verifyToken(token: string): Record<string, unknown> | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, signature] = parts;
  const expected = createHmac('sha256', getSecret()).update(data).digest('base64url');
  const sigBuf = Buffer.from(signature, 'base64url');
  const expBuf = Buffer.from(expected, 'base64url');
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString());
  } catch {
    return null;
  }
}

export function verifyPassword(password: string): boolean {
  const hash = sha256(password);
  const stored = getPasswordHash();
  if (!stored) return false;
  const hashBuf = Buffer.from(hash, 'hex');
  const storedBuf = Buffer.from(stored, 'hex');
  if (hashBuf.length !== storedBuf.length) return false;
  return timingSafeEqual(hashBuf, storedBuf);
}

export function createSession(): string {
  const token = signToken({ role: 'admin', iat: Math.floor(Date.now() / 1000) });
  const jar = cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: SESSION_DURATION,
    path: '/',
  });
  return token;
}

export function validateSession(): boolean {
  const jar = cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const payload = verifyToken(token);
  if (!payload || payload.role !== 'admin') return false;
  const iat = payload.iat as number;
  if (Date.now() / 1000 - iat > SESSION_DURATION) return false;
  return true;
}

export function destroySession() {
  const jar = cookies();
  jar.delete(SESSION_COOKIE);
}

export function updatePasswordHash(newPassword: string) {
  const newHash = sha256(newPassword);
  const jar = cookies();
  jar.set(PW_OVERRIDE_COOKIE, newHash, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 365 * 24 * 60 * 60,
    path: '/',
  });
}
