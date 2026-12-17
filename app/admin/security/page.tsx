'use client';

import { useState, useEffect } from 'react';
import { changePassword, getLoginHistory, type LoginAttempt } from '@/lib/admin/auth';
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';

function DeviceIcon({ device }: { device: string }) {
  if (device === 'Mobile') return <Smartphone className="h-4 w-4" />;
  if (device === 'Tablet') return <Tablet className="h-4 w-4" />;
  return <Monitor className="h-4 w-4" />;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleString('en-AU', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}

export default function SecurityPage() {
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [history, setHistory] = useState<LoginAttempt[]>([]);

  useEffect(() => {
    setHistory(getLoginHistory());
  }, []);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (newPw.length < 8) {
      setMessage({ type: 'error', text: 'New password must be at least 8 characters' });
      return;
    }
    if (newPw !== confirmPw) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    setLoading(true);
    const result = await changePassword(currentPw, newPw);
    setLoading(false);
    if (result.success) {
      setMessage({ type: 'success', text: 'Password changed successfully' });
      setCurrentPw('');
      setNewPw('');
      setConfirmPw('');
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to change password' });
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="flex items-center gap-3 text-xl font-bold text-slate-900 sm:text-2xl">
          <Shield className="h-6 w-6 text-blue-600 sm:h-7 sm:w-7" />
          Security Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">Change your password and review login activity</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Change password */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Lock className="h-5 w-5 text-slate-600" />
            Change Password
          </h2>

          {message && (
            <div
              className={`mb-5 flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              {message.text}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label htmlFor="currentPw" className="mb-1 block text-sm font-medium text-slate-700">
                Current Password
              </label>
              <div className="relative">
                <input
                  id="currentPw"
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="newPw" className="mb-1 block text-sm font-medium text-slate-700">
                New Password
              </label>
              <div className="relative">
                <input
                  id="newPw"
                  type={showNew ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                  minLength={8}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-400">Minimum 8 characters</p>
            </div>

            <div>
              <label htmlFor="confirmPw" className="mb-1 block text-sm font-medium text-slate-700">
                Confirm New Password
              </label>
              <input
                id="confirmPw"
                type="password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Security summary */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Security Overview</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-600">Total login attempts</span>
                <span className="font-semibold text-slate-900">{history.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-600">Successful logins</span>
                <span className="font-semibold text-green-600">{history.filter((h) => h.success).length}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-600">Failed attempts</span>
                <span className={`font-semibold ${history.filter((h) => !h.success).length > 0 ? 'text-red-600' : 'text-slate-400'}`}>
                  {history.filter((h) => !h.success).length}
                </span>
              </div>
            </div>
          </div>

          {history.filter((h) => !h.success).length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-red-800">
                <AlertTriangle className="h-5 w-5" />
                Failed Attempts Detail
              </h3>
              <div className="space-y-2">
                {history
                  .filter((h) => !h.success)
                  .slice(0, 10)
                  .map((attempt, i) => (
                    <div key={i} className="rounded-lg bg-white/60 px-4 py-2.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-red-700">{formatTime(attempt.timestamp)}</span>
                        <span className="inline-flex items-center gap-1 text-slate-600">
                          <DeviceIcon device={attempt.device} />
                          {attempt.browser} / {attempt.os}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
