'use client';

import { useState } from 'react';
import Link from 'next/link';

interface TripFormData {
  name: string;
  mobile: string;
  email: string;
  destinations: string[];
  travelDates: string;
  numberOfTravelers: string;
  budget: string;
  tripType: string;
  hotelPreference: string;
  transportation: string;
  meal: string;
  specialRequirements: string;
}

export default function PlanTripPage() {
  const [formData, setFormData] = useState<TripFormData>({
    name: '',
    mobile: '',
    email: '',
    destinations: [''],
    travelDates: '',
    numberOfTravelers: '',
    budget: '',
    tripType: '',
    hotelPreference: '',
    transportation: '',
    meal: '',
    specialRequirements: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDestinationChange = (index: number, value: string) => {
    const newDestinations = [...formData.destinations];
    newDestinations[index] = value;
    setFormData({ ...formData, destinations: newDestinations });
  };

  const addDestination = () => {
    setFormData({ ...formData, destinations: [...formData.destinations, ''] });
  };

  const removeDestination = (index: number) => {
    if (formData.destinations.length > 1) {
      const newDestinations = formData.destinations.filter((_, i) => i !== index);
      setFormData({ ...formData, destinations: newDestinations });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${apiUrl}/trip-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit trip request');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Safarva
            </Link>
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Trip Request Submitted!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Thank you! Our travel experts will contact you within 24 hours to plan your perfect trip.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Back to Home
              </Link>
              <Link
                href="/destinations"
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Browse Destinations
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            Safarva
          </Link>
        </div>
      </header>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Plan Your Dream Trip</h1>
              <p className="text-gray-600">Fill in your details and we'll create the perfect itinerary for you</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-teal-600">
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile No. *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="+91 1234567890"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip Details */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-teal-600">
                  Trip Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination(s) *
                    </label>
                    <div className="space-y-3">
                      {formData.destinations.map((destination, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="text"
                            required
                            value={destination}
                            onChange={(e) => handleDestinationChange(index, e.target.value)}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder={`Destination ${index + 1} (e.g., Manali, Goa, Jaipur)`}
                          />
                          {index === formData.destinations.length - 1 ? (
                            <button
                              type="button"
                              onClick={addDestination}
                              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
                            >
                              <span className="text-xl">+</span>
                              Add
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => removeDestination(index)}
                              className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Travel Dates *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.travelDates}
                        onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="e.g., 15-20 Dec 2024"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        No. of Travellers *
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.numberOfTravelers}
                        onChange={(e) => setFormData({ ...formData, numberOfTravelers: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget (per person) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="e.g., ₹25,000"
                    />
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-teal-600">
                  Preferences
                </h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Trip Type *
                      </label>
                      <select
                        required
                        value={formData.tripType}
                        onChange={(e) => setFormData({ ...formData, tripType: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select trip type</option>
                        <option value="family">Family Trip</option>
                        <option value="friends">Friends Trip</option>
                        <option value="couple">Couple Trip</option>
                        <option value="solo">Solo Trip</option>
                        <option value="honeymoon">Honeymoon</option>
                        <option value="adventure">Adventure Trip</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hotel Preference *
                      </label>
                      <select
                        required
                        value={formData.hotelPreference}
                        onChange={(e) => setFormData({ ...formData, hotelPreference: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select hotel preference</option>
                        <option value="3-star">3 Star</option>
                        <option value="4-star">4 Star</option>
                        <option value="5-star">5 Star</option>
                        <option value="budget">Budget Hotels</option>
                        <option value="luxury">Luxury Hotels</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Transportation *
                      </label>
                      <select
                        required
                        value={formData.transportation}
                        onChange={(e) => setFormData({ ...formData, transportation: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select transportation</option>
                        <option value="flight">Flight</option>
                        <option value="train">Train</option>
                        <option value="cab">Private Cab</option>
                        <option value="bus">Bus</option>
                        <option value="self-drive">Self Drive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Meal Preference *
                      </label>
                      <select
                        required
                        value={formData.meal}
                        onChange={(e) => setFormData({ ...formData, meal: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select meal preference</option>
                        <option value="breakfast">Breakfast Only</option>
                        <option value="half-board">Half Board (Breakfast + Dinner)</option>
                        <option value="full-board">Full Board (All Meals)</option>
                        <option value="all-inclusive">All Inclusive</option>
                        <option value="no-meal">No Meal Required</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requirements (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={formData.specialRequirements}
                      onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Any special requests, dietary requirements, accessibility needs, or specific activities you'd like to include..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                {error && (
                  <div
                    data-testid="plan-trip-error"
                    className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg"
                  >
                    {error}
                  </div>
                )}
                <button
                  data-testid="plan-trip-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 rounded-lg text-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
                >
                  {loading ? 'Submitting...' : 'Submit Trip Request'}
                </button>
                <p className="text-sm text-gray-500 text-center mt-4">
                  Our travel experts will review your request and contact you within 24 hours
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
