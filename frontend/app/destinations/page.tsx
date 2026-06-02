'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

interface State {
  name: string;
  slug: string;
}

interface Destination {
  name: string;
  slug: string;
  state: State;
  description: string;
  images: string[];
  categories: string[];
  bestTimeToVisit: string;
}

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const fetchStatesCallback = useCallback(async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/states`);
      const data = await response.json();
      setStates(data.states || []);
    } catch (error) {
      setStates([]);
    }
  }, []);

  const fetchDestinationsCallback = useCallback(async () => {
    try {
      let url = `${process.env.NEXT_PUBLIC_API_URL}/destinations?`;
      if (selectedState) url += `state=${selectedState}&`;
      if (selectedCategory) url += `category=${selectedCategory}`;

      const response = await fetch(url);
      const data = await response.json();
      setDestinations(data.destinations || []);
    } catch (error) {
      setDestinations([]);
    } finally {
      setLoading(false);
    }
  }, [selectedState, selectedCategory]);

  useEffect(() => {
    fetchStatesCallback();
    fetchDestinationsCallback();
  }, [fetchStatesCallback, fetchDestinationsCallback]);

  const categories = ['Popular', 'Trending', 'Adventure', 'Honeymoon', 'Family', 'Spiritual'];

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
              <Link href="/packages" className="text-gray-700 hover:text-teal-600">Packages</Link>
              <Link href="/login" className="text-teal-600 hover:text-teal-700 font-medium">Login</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Destinations</h1>
          <p className="text-xl text-white/90">Discover amazing places across India</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white shadow-sm py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* State Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="">All States</option>
                {states.map((state) => (
                  <option key={state.slug} value={state.slug}>{state.name}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600 mx-auto"></div>
            </div>
          )}
          
          {!loading && destinations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No destinations found</p>
            </div>
          )}
          
          {!loading && destinations.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
                >
                  <div className="relative h-48">
                    <img
                      src={dest.images[0] || '/placeholder.jpg'}
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                      {dest.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="px-3 py-1 bg-white/90 text-teal-600 text-xs font-semibold rounded-full"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{dest.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      📍 {dest.state.name}
                    </p>
                    <p className="text-gray-700 mb-4 line-clamp-3">{dest.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        🌤️ {dest.bestTimeToVisit}
                      </span>
                      <span className="text-teal-600 font-semibold hover:text-teal-700">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
