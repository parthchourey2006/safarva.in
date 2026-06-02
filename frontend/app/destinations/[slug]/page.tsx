'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface State {
  name: string;
  slug: string;
  description: string;
}

interface Destination {
  name: string;
  slug: string;
  state: State;
  description: string;
  images: string[];
  categories: string[];
  bestTimeToVisit: string;
  activities: string[];
  attractions: string[];
  travelTips: string;
}

export default function DestinationDetailPage() {
  const params = useParams();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDestinationCallback = useCallback(async (slug: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destinations/${slug}`);
      const data = await response.json();
      setDestination(data.destination);
    } catch (error) {
      // Error handled - destination will remain null
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (params.slug) {
      fetchDestinationCallback(params.slug as string);
    }
  }, [params.slug, fetchDestinationCallback]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600"></div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Destination not found</h1>
          <Link href="/destinations" className="text-teal-600 hover:text-teal-700">
            ← Back to destinations
          </Link>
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
            <nav className="flex items-center gap-6">
              <Link href="/" className="text-gray-700 hover:text-teal-600">Home</Link>
              <Link href="/destinations" className="text-gray-700 hover:text-teal-600">Destinations</Link>
              <Link href="/packages" className="text-gray-700 hover:text-teal-600">Packages</Link>
              <Link href="/login" className="text-teal-600 hover:text-teal-700 font-medium">Login</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <section className="relative h-96">
        <img
          src={destination.images[0]}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-2 mb-4">
              {destination.categories.map((cat) => (
                <span key={cat} className="px-3 py-1 bg-white/90 text-teal-600 text-sm font-semibold rounded-full">
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">{destination.name}</h1>
            <p className="text-xl text-white/90">📍 {destination.state.name}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Overview</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{destination.description}</p>
              </div>

              {/* Best Time to Visit */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">🌤️ Best Time to Visit</h2>
                <p className="text-gray-700 text-lg">{destination.bestTimeToVisit}</p>
              </div>

              {/* Activities */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🎯 Things to Do</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.activities.map((activity) => (
                    <div key={activity} className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg">
                      <span className="text-teal-600 text-xl">✓</span>
                      <span className="text-gray-800">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attractions */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🏛️ Must-Visit Attractions</h2>
                <div className="space-y-3">
                  {destination.attractions.map((attraction) => (
                    <div key={attraction} className="flex items-center gap-3 p-4 border-l-4 border-teal-600 bg-gray-50">
                      <span className="text-2xl">📍</span>
                      <span className="text-gray-800 font-medium">{attraction}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Tips */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">💡 Travel Tips</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{destination.travelTips}</p>
              </div>

              {/* Gallery */}
              {destination.images.length > 1 && (
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">📸 Gallery</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {destination.images.slice(1).map((image) => (
                      <img
                        key={image}
                        src={image}
                        alt={destination.name}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* CTA */}
                <div className="bg-gradient-to-br from-teal-600 to-blue-600 rounded-xl shadow-lg p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Plan Your Trip</h3>
                  <p className="mb-6">Ready to explore {destination.name}? Let us create a perfect itinerary for you!</p>
                  <Link
                    href="/dashboard"
                    className="block w-full bg-white text-teal-600 text-center font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Start Planning
                  </Link>
                </div>

                {/* State Info */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">About {destination.state.name}</h3>
                  <p className="text-gray-700 mb-4">{destination.state.description}</p>
                  <Link
                    href={`/destinations?state=${destination.state.slug}`}
                    className="text-teal-600 hover:text-teal-700 font-semibold"
                  >
                    More destinations in {destination.state.name} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
