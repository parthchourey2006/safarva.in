'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminShell from './AdminShell';
import { adminFetch } from './adminFetch';

interface Stats {
  total: number;
  new: number;
  contacted: number;
  inProgress: number;
  closed: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [pkgCount, setPkgCount] = useState<number | null>(null);
  const [destCount, setDestCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminFetch('/trip-requests/stats').then((r) => r.json()),
      adminFetch('/packages/admin/all').then((r) => r.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/destinations`).then((r) => r.json()),
    ])
      .then(([statsRes, pkgRes, destRes]) => {
        setStats(statsRes);
        setPkgCount((pkgRes.packages || []).length);
        setDestCount((destRes.destinations || []).length);
      })
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Leads', value: stats?.total ?? '—', accent: 'from-teal-500 to-blue-500', testid: 'stat-total-leads' },
    { label: 'New Leads', value: stats?.new ?? '—', accent: 'from-emerald-500 to-teal-500', testid: 'stat-new-leads' },
    { label: 'Contacted', value: stats?.contacted ?? '—', accent: 'from-blue-500 to-indigo-500', testid: 'stat-contacted' },
    { label: 'In Progress', value: stats?.inProgress ?? '—', accent: 'from-amber-500 to-orange-500', testid: 'stat-in-progress' },
    { label: 'Closed', value: stats?.closed ?? '—', accent: 'from-gray-500 to-slate-600', testid: 'stat-closed' },
    { label: 'Packages', value: pkgCount ?? '—', accent: 'from-purple-500 to-pink-500', testid: 'stat-packages' },
    { label: 'Destinations', value: destCount ?? '—', accent: 'from-rose-500 to-red-500', testid: 'stat-destinations' },
  ];

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-dashboard">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of leads and content across Safarva.</p>
        </div>

        {loading ? (
          <div className="animate-pulse grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-28 bg-white rounded-xl shadow-sm border border-gray-100" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cards.map((c) => (
              <div
                key={c.label}
                data-testid={c.testid}
                className="relative bg-white rounded-xl shadow-sm border border-gray-100 p-6 overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${c.accent}`}
                />
                <p className="text-sm text-gray-500">{c.label}</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{c.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Link
            href="/admin/leads"
            data-testid="quick-link-leads"
            className="block bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-teal-200 transition-all"
          >
            <h3 className="text-xl font-semibold text-gray-900">Manage Leads</h3>
            <p className="text-gray-600 mt-2">
              Review and respond to "Plan My Trip" submissions from users.
            </p>
            <span className="inline-block mt-4 text-teal-600 font-medium">View leads →</span>
          </Link>
          <Link
            href="/admin/packages"
            data-testid="quick-link-packages"
            className="block bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-teal-200 transition-all"
          >
            <h3 className="text-xl font-semibold text-gray-900">Manage Packages</h3>
            <p className="text-gray-600 mt-2">Create and curate tour packages shown on the public site.</p>
            <span className="inline-block mt-4 text-teal-600 font-medium">Open packages →</span>
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
