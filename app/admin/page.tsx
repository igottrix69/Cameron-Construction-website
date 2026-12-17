'use client';

import { useState, useEffect } from 'react';
import { getLoginHistory, type LoginAttempt } from '@/lib/admin/auth';
import {
  LayoutDashboard,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Monitor,
  Smartphone,
  Tablet,
  Clock,
} from 'lucide-react';

function DeviceIcon({ device }: { device: string }) {
  if (device === 'Mobile') return <Smartphone className="h-4 w-4" />;
  if (device === 'Tablet') return <Tablet className="h-4 w-4" />;
  return <Monitor className="h-4 w-4" />;
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function AdminDashboard() {
  const [history, setHistory] = useState<LoginAttempt[]>([]);

  useEffect(() => {
    setHistory(getLoginHistory());
  }, []);

  const totalLogins = history.filter((h) => h.success).length;
  const failedAttempts = history.filter((h) => !h.success).length;
  const recentFailed = history.filter((h) => !h.success).slice(0, 5);
  const lastLogin = history.find((h) => h.success);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="flex items-center gap-3 text-xl font-bold text-slate-900 sm:text-2xl">
          <LayoutDashboard className="h-6 w-6 text-blue-600 sm:h-7 sm:w-7" />
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">Admin overview and security monitoring</p>
      </div>

      {/* Stats cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{totalLogins}</p>
              <p className="text-xs text-slate-500">Successful Logins</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${failedAttempts > 0 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-400'}`}>
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{failedAttempts}</p>
              <p className="text-xs text-slate-500">Failed Attempts</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{history.length}</p>
              <p className="text-xs text-slate-500">Total Events</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="truncate text-sm font-bold text-slate-900">
                {lastLogin ? formatTime(lastLogin.timestamp) : 'Never'}
              </p>
              <p className="text-xs text-slate-500">Last Login</p>
            </div>
          </div>
        </div>
      </div>

      {/* Failed attempts alert */}
      {recentFailed.length > 0 && (
        <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-5">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-red-800">
            <AlertTriangle className="h-5 w-5" />
            Recent Failed Login Attempts
          </h2>
          <div className="space-y-2">
            {recentFailed.map((attempt, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3 rounded-lg bg-white/60 px-4 py-2.5 text-sm">
                <span className="font-medium text-red-700">{formatTime(attempt.timestamp)}</span>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <DeviceIcon device={attempt.device} />
                  {attempt.device}
                </span>
                <span className="text-slate-500">{attempt.browser} on {attempt.os}</span>
                <span className="text-slate-400">{attempt.screenRes}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full login history */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Login History</h2>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-5 py-3 text-left font-medium text-slate-500">Status</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Time</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Device</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Browser</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">OS</th>
                <th className="px-5 py-3 text-left font-medium text-slate-500">Screen</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                    No login history yet
                  </td>
                </tr>
              ) : (
                history.slice(0, 50).map((attempt, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="px-5 py-3">
                      {attempt.success ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                          <CheckCircle2 className="h-3 w-3" /> Success
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                          <AlertTriangle className="h-3 w-3" /> Failed
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-slate-700">{formatTime(attempt.timestamp)}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <DeviceIcon device={attempt.device} />
                        {attempt.device}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{attempt.browser}</td>
                    <td className="px-5 py-3 text-slate-600">{attempt.os}</td>
                    <td className="px-5 py-3 text-slate-400">{attempt.screenRes}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile card list */}
        <div className="divide-y divide-slate-100 md:hidden">
          {history.length === 0 ? (
            <div className="px-4 py-8 text-center text-slate-400">No login history yet</div>
          ) : (
            history.slice(0, 50).map((attempt, i) => (
              <div key={i} className="px-4 py-3">
                <div className="flex items-center justify-between">
                  {attempt.success ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                      <CheckCircle2 className="h-3 w-3" /> Success
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                      <AlertTriangle className="h-3 w-3" /> Failed
                    </span>
                  )}
                  <span className="text-xs text-slate-500">{formatTime(attempt.timestamp)}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <DeviceIcon device={attempt.device} />
                    {attempt.device}
                  </span>
                  <span>{attempt.browser}</span>
                  <span>{attempt.os}</span>
                  <span>{attempt.screenRes}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
