'use client';

import Link from 'next/link';

export default function PackagesPage() {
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
              <Link href="/login" className="text-teal-600 hover:text-teal-700 font-medium">Login</Link>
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

      {/* Coming Soon */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="text-6xl mb-6">📦</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Packages Coming Soon!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              We're curating amazing tour packages for you. In the meantime, explore our destinations!
            </p>
            <Link
              href="/destinations"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
