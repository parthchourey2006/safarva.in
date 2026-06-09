'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Logo from '../components/Logo';

interface TripFormData {
  name: string;
  mobile: string;
  email: string;
  destinations: string[];
  travelStartDate: string;
  travelEndDate: string;
  numberOfTravelers: string;
  budget: string;
  tripType: string;
  hotelPreference: string;
  transportation: string;
  meal: string;
  specialRequirements: string;
}

const ALL_TRIP_TYPES = [
  { value: 'family', label: 'Family Trip', minTravelers: 2 },
  { value: 'friends', label: 'Friends Trip', minTravelers: 2 },
  { value: 'couple', label: 'Couple Trip', minTravelers: 2, exact: 2 },
  { value: 'solo', label: 'Solo Trip', exact: 1 },
  { value: 'honeymoon', label: 'Honeymoon', exact: 2 },
  { value: 'adventure', label: 'Adventure Trip', minTravelers: 1 },
] as const;

const TRANSPORTATION_OPTIONS = [
  { value: 'flight', label: 'Flight' },
  { value: 'train', label: 'Train' },
  { value: 'cab', label: 'Private Cab' },
  { value: 'bus', label: 'Bus' },
  { value: 'mixed', label: 'Mixed Transportation' },
];

const today = () => new Date().toISOString().split('T')[0];

export default function PlanTripPage() {
  const [formData, setFormData] = useState<TripFormData>({
    name: '',
    mobile: '',
    email: '',
    destinations: [''],
    travelStartDate: '',
    travelEndDate: '',
    numberOfTravelers: '',
    budget: '',
    tripType: '',
    hotelPreference: '',
    transportation: '',
    meal: '',
    specialRequirements: '',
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

  // Filter trip types based on selected number of travellers
  const availableTripTypes = useMemo(() => {
    const n = parseInt(formData.numberOfTravelers || '0', 10);
    if (!n) return ALL_TRIP_TYPES;
    return ALL_TRIP_TYPES.filter((t) => {
      if ('exact' in t && t.exact !== undefined && n !== t.exact) return false;
      if ('minTravelers' in t && t.minTravelers !== undefined && n < t.minTravelers) return false;
      return true;
    });
  }, [formData.numberOfTravelers]);

  // Reset tripType if it becomes invalid after changing traveller count
  const handleTravelersChange = (value: string) => {
    const n = parseInt(value || '0', 10);
    let nextTripType = formData.tripType;
    if (n && nextTripType) {
      const stillValid = ALL_TRIP_TYPES.find((t) => t.value === nextTripType);
      if (stillValid) {
        if ('exact' in stillValid && stillValid.exact !== undefined && n !== stillValid.exact) {
          nextTripType = '';
        } else if (
          'minTravelers' in stillValid &&
          stillValid.minTravelers !== undefined &&
          n < stillValid.minTravelers
        ) {
          nextTripType = '';
        }
      }
    }
    setFormData({ ...formData, numberOfTravelers: value, tripType: nextTripType });
  };

  const formatDateLabel = (iso: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const travelDatesLabel = useMemo(() => {
    if (!formData.travelStartDate) return '';
    if (!formData.travelEndDate) return formatDateLabel(formData.travelStartDate);
    return `${formatDateLabel(formData.travelStartDate)} → ${formatDateLabel(formData.travelEndDate)}`;
  }, [formData.travelStartDate, formData.travelEndDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Only first destination is required
    const firstDestination = (formData.destinations[0] || '').trim();
    if (!firstDestination) {
      setError('Please enter at least one destination.');
      setLoading(false);
      return;
    }
    if (!formData.travelStartDate || !formData.travelEndDate) {
      setError('Please select both start and end travel dates.');
      setLoading(false);
      return;
    }
    if (new Date(formData.travelEndDate) < new Date(formData.travelStartDate)) {
      setError('End date cannot be before start date.');
      setLoading(false);
      return;
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const cleanDestinations = formData.destinations
        .map((d) => d.trim())
        .filter((d) => d.length > 0);

      const payload = {
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        destinations: cleanDestinations,
        travelDates: `${formatDateLabel(formData.travelStartDate)} → ${formatDateLabel(formData.travelEndDate)}`,
        numberOfTravelers: formData.numberOfTravelers,
        budget: formData.budget,
        tripType: formData.tripType,
        hotelPreference: formData.hotelPreference,
        transportation: formData.transportation,
        meal: formData.meal,
        specialRequirements: formData.specialRequirements,
      };

      const res = await fetch(`${apiUrl}/trip-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit trip request');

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
            <Logo />
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12" data-testid="plan-trip-success">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trip Request Submitted!</h2>
            <p className="text-xl text-gray-600 mb-8">
              Thank you! Our team will contact you shortly to plan your perfect trip.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
          <Logo />
        </div>
      </header>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Plan Your Dream Trip</h1>
              <p className="text-gray-600">
                Fill in your details and we&apos;ll create the perfect itinerary for you
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-teal-600">
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                    <input
                      data-testid="pt-name"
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
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mobile No. *</label>
                      <input
                        data-testid="pt-mobile"
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="+91 1234567890"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input
                        data-testid="pt-email"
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
                      Destination(s) <span className="text-gray-500 text-xs">(at least 1 required)</span>
                    </label>
                    <div className="space-y-3">
                      {formData.destinations.map((destination, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            data-testid={`pt-destination-${index}`}
                            type="text"
                            required={index === 0}
                            value={destination}
                            onChange={(e) => handleDestinationChange(index, e.target.value)}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder={
                              index === 0
                                ? 'Primary destination (e.g., Manali) *'
                                : `Additional destination ${index + 1} (optional)`
                            }
                          />
                          {index === formData.destinations.length - 1 ? (
                            <button
                              data-testid="pt-add-destination"
                              type="button"
                              onClick={addDestination}
                              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
                            >
                              <span className="text-xl">+</span>
                              Add
                            </button>
                          ) : (
                            <button
                              data-testid={`pt-remove-destination-${index}`}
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

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Travel Dates *
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Start date</label>
                        <input
                          data-testid="pt-start-date"
                          type="date"
                          required
                          min={today()}
                          value={formData.travelStartDate}
                          onChange={(e) => {
                            const next = { ...formData, travelStartDate: e.target.value };
                            if (
                              next.travelEndDate &&
                              new Date(next.travelEndDate) < new Date(e.target.value)
                            ) {
                              next.travelEndDate = '';
                            }
                            setFormData(next);
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">End date</label>
                        <input
                          data-testid="pt-end-date"
                          type="date"
                          required
                          min={formData.travelStartDate || today()}
                          value={formData.travelEndDate}
                          onChange={(e) => setFormData({ ...formData, travelEndDate: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    {travelDatesLabel && (
                      <p className="mt-2 text-sm text-teal-600" data-testid="pt-dates-summary">
                        Selected: {travelDatesLabel}
                      </p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">No. of Travellers *</label>
                      <input
                        data-testid="pt-travelers"
                        type="number"
                        required
                        min="1"
                        value={formData.numberOfTravelers}
                        onChange={(e) => handleTravelersChange(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Budget (per person) *</label>
                      <input
                        data-testid="pt-budget"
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
              </div>

              {/* Preferences */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-teal-600">
                  Preferences
                </h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Trip Type *</label>
                      <select
                        data-testid="pt-trip-type"
                        required
                        value={formData.tripType}
                        onChange={(e) => setFormData({ ...formData, tripType: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">
                          {formData.numberOfTravelers
                            ? 'Select trip type'
                            : 'Enter travellers first'}
                        </option>
                        {availableTripTypes.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                      {formData.numberOfTravelers === '1' && (
                        <p className="mt-1 text-xs text-gray-500">Solo trip option shown for 1 traveller.</p>
                      )}
                      {formData.numberOfTravelers === '2' && (
                        <p className="mt-1 text-xs text-gray-500">Honeymoon &amp; couple available for 2 travellers.</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hotel Preference *</label>
                      <select
                        data-testid="pt-hotel"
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
                      <label className="block text-sm font-medium text-gray-700 mb-2">Transportation *</label>
                      <select
                        data-testid="pt-transport"
                        required
                        value={formData.transportation}
                        onChange={(e) => setFormData({ ...formData, transportation: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select transportation</option>
                        {TRANSPORTATION_OPTIONS.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Meal Preference *</label>
                      <select
                        data-testid="pt-meal"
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
                      data-testid="pt-special"
                      rows={4}
                      value={formData.specialRequirements}
                      onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Any special requests, dietary requirements, accessibility needs, or specific activities you'd like to include..."
                    />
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
                  Our team will contact you shortly after reviewing your request.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
