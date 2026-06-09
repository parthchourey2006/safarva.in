'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Logo from '../components/Logo';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminShell({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('safarva_admin_token') : null;
    if (!token) {
      router.replace('/admin/login');
      return;
    }
    // Verify token
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('invalid');
        setReady(true);
      })
      .catch(() => {
        localStorage.removeItem('safarva_admin_token');
        router.replace('/admin/login');
      });
  }, [router]);

  const logout = () => {
    localStorage.removeItem('safarva_admin_token');
    router.replace('/admin/login');
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600"></div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', testid: 'admin-nav-dashboard' },
    { href: '/admin/leads', label: 'Leads', testid: 'admin-nav-leads' },
    { href: '/admin/states', label: 'States', testid: 'admin-nav-states' },
    { href: '/admin/destinations', label: 'Destinations', testid: 'admin-nav-destinations' },
    { href: '/admin/packages', label: 'Packages', testid: 'admin-nav-packages' },
    { href: '/admin/settings', label: 'General Settings', testid: 'admin-nav-settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Logo href="/admin" size="lg" variant="dark" />
          <p className="text-xs text-gray-500 mt-2 tracking-widest uppercase">Admin Console</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                data-testid={item.testid}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button
            data-testid="admin-logout-button"
            onClick={logout}
            className="w-full text-left px-4 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            Sign out
          </button>
          <Link
            href="/"
            target="_blank"
            className="block mt-2 px-4 py-2 text-xs text-gray-500 hover:text-teal-400"
          >
            View website ↗
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-x-auto">{children}</main>
    </div>
  );
}
