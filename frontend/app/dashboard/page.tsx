'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  user_id: string;
  name: string;
  email: string;
  picture?: string;
  role: string;
  isVerified: boolean;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
          credentials: 'include',
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error('Not authenticated');
        }

        const data = await response.json();
        setUser(data.user);
        setLoading(false);
      } catch (error: any) {
        console.error('Auth check failed:', error);
        setLoading(false);
        // Redirect to login
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Redirecting to login...</p>
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Safarva
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-6 mb-6">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="w-24 h-24 rounded-full"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-white text-3xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm rounded-full">
                  {user.role}
                </span>
                {user.isVerified && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                    ✓ Verified
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Sections */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/plan-trip"
            className="bg-gradient-to-br from-teal-500 to-blue-500 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:scale-105 text-white"
          >
            <div className="text-4xl mb-4">✈️</div>
            <h3 className="text-xl font-bold mb-2">Plan New Trip</h3>
            <p className="text-white/90">Start planning your dream vacation</p>
          </Link>

          <Link
            href="/dashboard/bookings"
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-teal-500"
          >
            <div className="text-4xl mb-4">📖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">My Bookings</h3>
            <p className="text-gray-600">View and manage your trips</p>
          </Link>

          <Link
            href="/dashboard/wishlist"
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-teal-500"
          >
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Wishlist</h3>
            <p className="text-gray-600">Saved destinations & packages</p>
          </Link>

          <Link
            href="/dashboard/profile"
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-teal-500"
          >
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Profile Settings</h3>
            <p className="text-gray-600">Update your information</p>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-gradient-to-br from-teal-600 to-blue-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Ready for your next adventure?</h2>
          <p className="mb-6">Explore our curated packages and destinations</p>
          <div className="flex gap-4">
            <Link
              href="/packages"
              className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Packages
            </Link>
            <Link
              href="/destinations"
              className="bg-white/10 backdrop-blur-md text-white border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
