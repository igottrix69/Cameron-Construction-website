const LOGIN_LOG_KEY = 'ccs_admin_login_log';

export type LoginAttempt = {
  timestamp: string;
  success: boolean;
  browser: string;
  os: string;
  device: string;
  screenRes: string;
};

function parseUserAgent(): { browser: string; os: string; device: string } {
  if (typeof navigator === 'undefined') return { browser: 'Unknown', os: 'Unknown', device: 'Unknown' };
  const ua = navigator.userAgent;
  let browser = 'Unknown';
  if (ua.includes('Firefox/')) browser = 'Firefox';
  else if (ua.includes('Edg/')) browser = 'Edge';
  else if (ua.includes('Chrome/')) browser = 'Chrome';
  else if (ua.includes('Safari/') && !ua.includes('Chrome')) browser = 'Safari';
  else if (ua.includes('Opera') || ua.includes('OPR/')) browser = 'Opera';

  let os = 'Unknown';
  if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Linux') && !ua.includes('Android')) os = 'Linux';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';

  let device = 'Desktop';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) device = 'Mobile';
  else if (/Tablet|iPad/i.test(ua)) device = 'Tablet';

  return { browser, os, device };
}

function logAttempt(success: boolean) {
  if (typeof window === 'undefined') return;
  const { browser, os, device } = parseUserAgent();
  const attempt: LoginAttempt = {
    timestamp: new Date().toISOString(),
    success,
    browser,
    os,
    device,
    screenRes: `${window.screen.width}x${window.screen.height}`,
  };
  const log = getLoginHistory();
  log.unshift(attempt);
  if (log.length > 200) log.length = 200;
  localStorage.setItem(LOGIN_LOG_KEY, JSON.stringify(log));
}

export function getLoginHistory(): LoginAttempt[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(LOGIN_LOG_KEY) || '[]');
  } catch {
    return [];
  }
}

export async function login(password: string): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      logAttempt(true);
      return { success: true };
    }
    logAttempt(false);
    return { success: false, error: data.error || 'Login failed' };
  } catch {
    logAttempt(false);
    return { success: false, error: 'Network error' };
  }
}

export async function checkSession(): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/session');
    const data = await res.json();
    return data.authenticated === true;
  } catch {
    return false;
  }
}

export async function logout(): Promise<void> {
  await fetch('/api/admin/logout', { method: 'POST' });
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch('/api/admin/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (res.ok && data.success) return { success: true };
    return { success: false, error: data.error || 'Failed to change password' };
  } catch {
    return { success: false, error: 'Network error' };
  }
}
