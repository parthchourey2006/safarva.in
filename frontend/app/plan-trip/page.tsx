'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PlanTripPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: '',
    state: '',
    travelType: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    budget: '',
    preferences: [] as string[],
    isHoneymoon: false,
    specialRequests: ''
  });

  const isStep1Valid = formData.state;
  const isStep2Valid = formData.startDate && formData.budget;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert('Trip request submitted! We will contact you soon.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Safarva
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-teal-600">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Plan Your Dream Trip</h1>
            <p className="text-gray-600 mb-8">Tell us your preferences and we'll create a perfect itinerary</p>

            {/* Progress Steps */}
            <div className="flex justify-between mb-8">
              {[1, 2, 3].map((s) => {
                const getStepLabel = (stepNum: number) => {
                  if (stepNum === 1) return 'Destination';
                  if (stepNum === 2) return 'Details';
                  return 'Preferences';
                };
                
                return (
                  <div key={s} className="flex-1">
                    <div className={`h-2 rounded ${step >= s ? 'bg-teal-600' : 'bg-gray-200'}`}></div>
                    <p className={`text-sm mt-2 ${step >= s ? 'text-teal-600 font-semibold' : 'text-gray-400'}`}>
                      {getStepLabel(s)}
                    </p>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Destination */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select State
                    </label>
                    <select
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Choose a state</option>
                      <option value="himachal-pradesh">Himachal Pradesh</option>
                      <option value="rajasthan">Rajasthan</option>
                      <option value="kerala">Kerala</option>
                      <option value="goa">Goa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Destination (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      placeholder="e.g., Manali, Jaipur"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Travel Type
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {['Family', 'Friends', 'Solo', 'Couple', 'Honeymoon', 'Adventure'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ 
                            ...formData, 
                            travelType: type,
                            isHoneymoon: type === 'Honeymoon'
                          })}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.travelType === type
                              ? 'border-teal-600 bg-teal-50 text-teal-700 font-semibold'
                              : 'border-gray-300 hover:border-teal-400'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => isStep1Valid && setStep(2)}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:bg-gray-400"
                    disabled={!isStep1Valid}
                  >
                    Next →
                  </button>
                </div>
              )}

              {/* Step 2: Travel Details */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Travelers
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.travelers}
                      onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget (per person)
                    </label>
                    <select
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Select budget range</option>
                      <option value="budget">₹10,000 - ₹20,000</option>
                      <option value="moderate">₹20,000 - ₹40,000</option>
                      <option value="luxury">₹40,000+</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => isStep2Valid && setStep(3)}
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:bg-gray-400"
                      disabled={!isStep2Valid}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Preferences */}
              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests or Preferences
                    </label>
                    <textarea
                      rows={4}
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      placeholder="Any specific hotels, activities, dietary requirements, or special occasions?"
                    ></textarea>
                  </div>

                  {formData.isHoneymoon && (
                    <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
                      <p className="text-pink-800 font-semibold">🎉 Honeymoon Special!</p>
                      <p className="text-pink-700 text-sm">We'll add romantic experiences and special surprises to your itinerary.</p>
                    </div>
                  )}

                  <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                    <h3 className="font-semibold text-teal-900 mb-2">Your Trip Summary</h3>
                    <ul className="text-sm text-teal-800 space-y-1">
                      <li>📍 <strong>State:</strong> {formData.state}</li>
                      <li>👥 <strong>Travelers:</strong> {formData.travelers}</li>
                      <li>📅 <strong>Duration:</strong> {formData.startDate} to {formData.endDate}</li>
                      <li>💰 <strong>Budget:</strong> {formData.budget}</li>
                      <li>🎯 <strong>Type:</strong> {formData.travelType}</li>
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                      Submit Request 🎉
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
