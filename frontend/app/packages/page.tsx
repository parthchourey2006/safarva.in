'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface PkgDestination {
  name: string;
  slug: string;
}

interface PackageItem {
  _id: string;
  name: string;
  slug: string;
  destination: PkgDestination | null;
  description: string;
  duration: string;
  price: number;
  images: string[];
  isFeatured: boolean;
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/packages`)
      .then((r) => r.json())
      .then((data) => setPackages(data.packages || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Safarva
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/" className="text-gray-700 hover:text-teal-600">Home</Link>
              <Link href="/destinations" className="text-gray-700 hover:text-teal-600">Destinations</Link>
              <Link href="/packages" className="text-teal-600 font-semibold">Packages</Link>
              <Link href="/plan-trip" className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium">
                Plan My Trip
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Travel Packages</h1>
          <p className="text-xl text-white/90">Curated tour packages for unforgettable experiences</p>
        </div>
      </section>

      {/* Listing */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600"></div>
            </div>
          ) : packages.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-3xl mx-auto" data-testid="packages-empty">
              <div className="text-6xl mb-6">📦</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Packages Coming Soon!</h2>
              <p className="text-xl text-gray-600 mb-8">
                We&apos;re curating amazing tour packages for you. In the meantime, explore our destinations or plan a custom trip.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/destinations" className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
                  Explore Destinations
                </Link>
                <Link href="/plan-trip" className="inline-block bg-white border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-4 rounded-lg font-semibold transition-colors">
                  Plan Custom Trip
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="packages-grid">
              {packages.map((pkg) => (
                <div
                  key={pkg._id}
                  data-testid={`public-package-${pkg.slug}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
                >
                  <div className="relative h-48">
                    {pkg.images?.[0] ? (
                      <img src={pkg.images[0]} alt={pkg.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-teal-400 to-blue-400" />
                    )}
                    {pkg.isFeatured && (
                      <span className="absolute top-3 left-3 px-3 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full">
                        ★ Featured
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">
                      📍 {pkg.destination?.name || '—'} · 🕒 {pkg.duration}
                    </p>
                    <p className="text-gray-700 line-clamp-3 mb-4">{pkg.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-teal-600">₹{pkg.price?.toLocaleString()}</span>
                      <Link
                        href="/plan-trip"
                        className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        Enquire →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
